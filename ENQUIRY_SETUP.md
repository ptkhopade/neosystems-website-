# Enquiry delivery setup

The enquiry form is implemented by the site's Cloudflare Worker at `/api/enquiry`. It validates every submission on the server, requires Cloudflare Turnstile, and sends the validated record to an approved capture webhook. It never reports success until that webhook returns a successful response.

## Required Cloudflare Worker variables

Configure these for the production Worker in **Settings → Variables and Secrets**. Keep the secret values out of Git.

| Variable | Type | Purpose |
| --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Plain text | The public site key for the Turnstile widget. |
| `TURNSTILE_SECRET_KEY` | Secret | Server-side Turnstile verification key. |
| `CONTACT_WEBHOOK_URL` | Secret | HTTPS endpoint of the approved CRM, inbox automation, or internal capture service. |
| `CONTACT_WEBHOOK_AUTH` | Secret, optional | Bearer token sent to the approved capture service. |

The receiving service must durably store the enquiry before returning a 2xx response. A non-2xx response makes the form display an error and does not claim the enquiry was sent.

## Test before production

1. Create a Turnstile widget for the preview hostname and production domain.
2. Configure a preview capture endpoint that is separate from production.
3. Submit one test for each enquiry type: Contact Us, Request a Quote, NeoTimex Demo Request, and Website Consultation.
4. Confirm the webhook received the expected record, then confirm the browser displays the reference number.
5. Verify that invalid fields, a failed Turnstile challenge, an unreachable webhook, and a non-2xx webhook response each display an error instead of a success state.
