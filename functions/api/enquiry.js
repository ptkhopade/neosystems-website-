const INTENTS = new Set([
  'contact-us',
  'request-quote',
  'neotimex-demo',
  'website-consultation',
]);

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  },
});

const clean = (value, limit) => String(value ?? '').trim().replace(/\s+/g, ' ').slice(0, limit);

function validate(payload) {
  const enquiry = {
    name: clean(payload.name, 100),
    email: clean(payload.email, 254).toLowerCase(),
    company: clean(payload.company, 160),
    phone: clean(payload.phone, 40),
    intent: clean(payload.intent, 40),
    message: clean(payload.message, 3000),
    source: clean(payload.source, 120),
  };
  const errors = {};
  if (enquiry.name.length < 2) errors.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) errors.email = 'Enter a valid work email address.';
  if (enquiry.company.length < 2) errors.company = 'Enter your organisation name.';
  if (enquiry.phone.length < 7) errors.phone = 'Enter a valid phone number.';
  if (!INTENTS.has(enquiry.intent)) errors.intent = 'Choose a valid enquiry type.';
  if (enquiry.message.length < 10) errors.message = 'Please provide a little more detail.';
  return { enquiry, errors };
}

async function verifyTurnstile(token, request, secret) {
  const body = new URLSearchParams({ secret, response: token });
  const remoteIp = request.headers.get('CF-Connecting-IP');
  if (remoteIp) body.set('remoteip', remoteIp);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result.success === true;
}

export async function onRequestGet({ env }) {
  return json({
    ready: Boolean(env.PUBLIC_TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY && env.CONTACT_WEBHOOK_URL),
    turnstileSiteKey: env.PUBLIC_TURNSTILE_SITE_KEY || null,
  });
}

export async function onRequestPost({ request, env }) {
  const requestUrl = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin && origin !== requestUrl.origin) return json({ error: 'This request was blocked.' }, 403);
  if (!request.headers.get('Content-Type')?.includes('application/json')) {
    return json({ error: 'Invalid enquiry format.' }, 415);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'Invalid enquiry format.' }, 400);
  }

  if (clean(payload.website, 200)) return json({ error: 'Unable to process this enquiry.' }, 400);
  const { enquiry, errors } = validate(payload);
  if (Object.keys(errors).length) return json({ error: 'Please correct the highlighted details.', fields: errors }, 422);
  if (!payload.consent) return json({ error: 'Please confirm that we may use these details to respond.' }, 422);

  if (!env.TURNSTILE_SECRET_KEY || !env.CONTACT_WEBHOOK_URL) {
    return json({ error: 'Online enquiries are not configured. Please call, email, or use WhatsApp.' }, 503);
  }
  if (!clean(payload.turnstileToken, 4096) || !await verifyTurnstile(payload.turnstileToken, request, env.TURNSTILE_SECRET_KEY)) {
    return json({ error: 'Spam verification failed. Please try again.' }, 400);
  }

  const reference = crypto.randomUUID();
  const delivery = await fetch(env.CONTACT_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(env.CONTACT_WEBHOOK_AUTH ? { Authorization: `Bearer ${env.CONTACT_WEBHOOK_AUTH}` } : {}),
    },
    body: JSON.stringify({
      event: 'website_enquiry',
      reference,
      receivedAt: new Date().toISOString(),
      enquiry,
    }),
  });

  if (!delivery.ok) {
    console.error('Enquiry delivery failed', { reference, status: delivery.status });
    return json({ error: 'We could not securely deliver your enquiry. Please use phone, email, or WhatsApp.' }, 502);
  }
  return json({ accepted: true, reference }, 201);
}
