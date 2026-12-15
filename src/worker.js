// Cloudflare Worker for aisec.techclick.in
// Serves static assets via env.ASSETS and handles /api/submit-enquiry + /api/recording/:id
// Stores customer voice/video recordings in Cloudflare R2 (DOCUMENTS) and routes submissions
// to ai.techclick.in/api/contact (Brevo email + ai.techclick.in/admin Queries dashboard + Telegram).

const MAX_RECORDING_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_EXT = new Set(['webm', 'mp3', 'wav', 'm4a', 'ogg', 'mp4', 'aac', 'mpeg']);

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extraHeaders,
    },
  });
}

function randomHex(bytes = 12) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

function safeExt(filename, mime) {
  const fromName = String(filename || '').split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (ALLOWED_EXT.has(fromName)) return fromName;
  const m = String(mime || '').toLowerCase();
  if (m.includes('webm')) return 'webm';
  if (m.includes('mpeg') || m.includes('mp3')) return 'mp3';
  if (m.includes('wav')) return 'wav';
  if (m.includes('ogg')) return 'ogg';
  if (m.includes('mp4') || m.includes('m4a')) return 'm4a';
  return 'webm';
}

function isAllowedMedia(mime, ext) {
  const m = String(mime || '').toLowerCase();
  return m.startsWith('audio/') || m.startsWith('video/') || ALLOWED_EXT.has(ext);
}

async function handleSubmitEnquiry(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405);

  const ct = (request.headers.get('content-type') || '').toLowerCase();
  let name = '', email = '', phone = '', course = '', mode = '', notes = '', page = '', website = '';
  let recFile = null;

  try {
    if (ct.includes('multipart/form-data')) {
      const fd = await request.formData();
      name = String(fd.get('name') || '').trim();
      email = String(fd.get('email') || '').trim().toLowerCase();
      phone = String(fd.get('phone') || '').trim();
      course = String(fd.get('course') || 'AI Security / AI for Work').trim();
      mode = String(fd.get('mode') || 'Live + Recorded').trim();
      notes = String(fd.get('notes') || '').trim();
      page = String(fd.get('page') || '/').trim();
      website = String(fd.get('website') || '').trim();
      const f = fd.get('recording');
      if (f && typeof f === 'object' && typeof f.arrayBuffer === 'function' && f.size > 0) {
        recFile = f;
      }
    } else {
      const body = await request.json();
      name = String(body.name || '').trim();
      email = String(body.email || '').trim().toLowerCase();
      phone = String(body.phone || '').trim();
      course = String(body.course || 'AI Security / AI for Work').trim();
      mode = String(body.mode || 'Live + Recorded').trim();
      notes = String(body.notes || '').trim();
      page = String(body.page || '/').trim();
      website = String(body.website || '').trim();
    }
  } catch {
    return json({ ok: false, error: 'invalid_form_data' }, 400);
  }

  // Honeypot spam trap
  if (website) return json({ ok: true, ticketId: 'accepted' }, 200);

  if (!name || name.length > 120) return json({ ok: false, error: 'Please enter your full name.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  if (phone && phone.replace(/[^0-9]/g, '').length < 7) return json({ ok: false, error: 'Please enter a valid phone/WhatsApp number.' }, 400);

  let recordingUrl = null;
  let recordingMeta = null;

  if (recFile) {
    if (recFile.size > MAX_RECORDING_BYTES) {
      return json({ ok: false, error: 'Recording exceeds 15 MB limit. Please keep voice notes under 5 minutes.' }, 413);
    }
    const ext = safeExt(recFile.name, recFile.type);
    if (!isAllowedMedia(recFile.type, ext)) {
      return json({ ok: false, error: 'Unsupported recording format. Please record audio or upload MP3/WAV/M4A/WEBM/MP4.' }, 400);
    }
    if (!env.DOCUMENTS) {
      return json({ ok: false, error: 'Recording storage is temporarily unavailable.' }, 500);
    }

    const recId = randomHex(10);
    const token = randomHex(14);
    const datePrefix = new Date().toISOString().slice(0, 10);
    const r2Key = `aisec-recordings/${datePrefix}/${recId}.${ext}`;
    const contentType = recFile.type || (ext === 'mp4' ? 'video/mp4' : `audio/${ext}`);

    const buf = await recFile.arrayBuffer();
    await env.DOCUMENTS.put(r2Key, buf, {
      httpMetadata: { contentType },
      customMetadata: {
        token,
        originalName: String(recFile.name || `voice-note.${ext}`).slice(0, 120),
        submitterEmail: email,
        submitterName: name.slice(0, 80),
        uploadedAt: new Date().toISOString(),
      },
    });

    if (env.ENROLLMENT_MIRROR) {
      await env.ENROLLMENT_MIRROR.put(
        `aisec-rec:${recId}`,
        JSON.stringify({ r2Key, token, contentType, size: recFile.size, originalName: recFile.name || `voice-note.${ext}` }),
        { expirationTtl: 60 * 60 * 24 * 365 }
      );
    }

    recordingUrl = `https://aisec.techclick.in/api/recording/${recId}?t=${token}`;
    recordingMeta = { id: recId, sizeKb: Math.round(recFile.size / 1024), type: contentType };
  }

  const subject = `[aisec.techclick.in] ${course.slice(0, 130)}`;
  const messageLines = [
    `Site: aisec.techclick.in (${page})`,
    `Course / Track: ${course}`,
    `Preferred Mode: ${mode}`,
    phone ? `WhatsApp / Phone: ${phone}` : null,
    notes ? `\nMessage / Background:\n${notes}` : '\nMessage / Background: (No additional notes provided)',
    recordingUrl ? `\nCustomer Recording (${recordingMeta.sizeKb} KB): ${recordingUrl}` : '\nCustomer Recording: None attached',
  ].filter(Boolean).join('\n');

  const contactPayload = {
    name,
    email,
    phone: phone || undefined,
    subject,
    message: messageLines,
    source: 'web',
  };

  // Forward to ai.techclick.in/api/contact via Cloudflare Service Binding (zero CORS, instant Brevo email + ai.techclick.in/admin dashboard + Telegram)
  let ticketId = null;
  let emailSent = false;
  try {
    const targetReq = new Request('https://ai.techclick.in/api/contact', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'user-agent': 'Mozilla/5.0 (compatible; TechClick-Aisec-Bridge/1.0)',
      },
      body: JSON.stringify(contactPayload),
    });
    const resp = env.AI_WORKER ? await env.AI_WORKER.fetch(targetReq) : await fetch(targetReq);
    if (resp.ok) {
      const data = await resp.json();
      ticketId = data.ticketId || null;
      emailSent = !!data.emailSent;
    }
  } catch (e) {
    console.error('[aisec-enquiry] ai.techclick.in bridge failed:', e && e.message);
  }

  // Fail-safe direct KV write into ENROLLMENT_MIRROR (same bucket ai.techclick.in/admin reads!) if bridge did not return a ticketId
  if (!ticketId && env.ENROLLMENT_MIRROR) {
    ticketId = randomHex(8);
    const ts = new Date().toISOString();
    const fallbackKey = `contact-log:${ts}:${ticketId}`;
    await env.ENROLLMENT_MIRROR.put(
      fallbackKey,
      JSON.stringify({
        type: 'contact',
        ticketId,
        ...contactPayload,
        recordingUrl,
        submittedAt: ts,
        status: 'new',
      })
    );
  }

  return json({
    ok: true,
    ticketId: ticketId || randomHex(6),
    emailSent,
    hasRecording: !!recordingUrl,
    recordingUrl,
  });
}

async function handleGetRecording(request, env, recId) {
  const url = new URL(request.url);
  const token = url.searchParams.get('t') || '';
  if (!recId || !token || !env.ENROLLMENT_MIRROR || !env.DOCUMENTS) {
    return new Response('Not found', { status: 404 });
  }

  const metaRaw = await env.ENROLLMENT_MIRROR.get(`aisec-rec:${recId}`);
  if (!metaRaw) return new Response('Recording not found', { status: 404 });

  let meta;
  try { meta = JSON.parse(metaRaw); } catch { return new Response('Invalid metadata', { status: 500 }); }
  if (meta.token !== token) return new Response('Forbidden', { status: 403 });

  const obj = await env.DOCUMENTS.get(meta.r2Key);
  if (!obj) return new Response('Recording file missing', { status: 404 });

  const headers = new Headers();
  headers.set('content-type', meta.contentType || 'audio/webm');
  headers.set('content-disposition', `inline; filename="${String(meta.originalName || 'recording.webm').replace(/"/g, '')}"`);
  headers.set('cache-control', 'private, max-age=3600');
  headers.set('x-robots-tag', 'noindex, nofollow');
  return new Response(obj.body, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/submit-enquiry') {
      return handleSubmitEnquiry(request, env);
    }
    if (url.pathname.startsWith('/api/recording/')) {
      const recId = url.pathname.slice('/api/recording/'.length).replace(/[^a-z0-9]/gi, '');
      return handleGetRecording(request, env, recId);
    }
    return env.ASSETS.fetch(request);
  },
};
