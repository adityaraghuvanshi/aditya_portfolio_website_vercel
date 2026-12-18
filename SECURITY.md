# Security

This is a static, client-only site: no backend, no database, no cookies, and nothing a visitor types is sent to a
server by the site. The contact form opens the visitor's own WhatsApp or Gmail with the message filled in.

## HTTP headers (`vercel.json`)

All security headers are sent by the server. There are no `<meta http-equiv>` copies in `index.html`.

| Header | Value / purpose |
| --- | --- |
| `Content-Security-Policy` | Everything `'self'` only. No `'unsafe-inline'` or `'unsafe-eval'`, no third-party origins, no `data:` URLs. `object-src`, `frame-src`, `worker-src`, `media-src` are `'none'`. `base-uri 'none'`, `form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests`. |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains; preload` |
| `X-Frame-Options` | `DENY` (clickjacking; legacy twin of `frame-ancestors`) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Camera, microphone, geolocation, payment, USB, serial, Bluetooth, HID, motion sensors and Topics all disabled |
| `Cross-Origin-Opener-Policy` | `same-origin` (isolates the window from pages it opens) |
| `Cross-Origin-Resource-Policy` | `same-site` (other sites cannot embed the files) |
| `X-Permitted-Cross-Domain-Policies` | `none` |
| `X-XSS-Protection` | `0` (the legacy filter is disabled, as recommended; the CSP does this job) |

### The one inline style block

The loader's CSS is inline in `index.html` so the loader paints before any other file arrives. It is allowed by its
SHA-256 hash in `style-src`, not by `'unsafe-inline'`. `vite.config.ts` checks the built page on every build and
**fails the build** if the hash in `vercel.json` doesn't match, printing the value to paste. Styles that React sets
through the `style` prop use the CSSOM, which CSP allows. Scripts are only the bundled files (`script-src 'self'`).

## Contact form (`src/components/sections/contact.tsx`, `src/utils/security.ts`)

- **No server, no storage.** Nothing is posted, logged or kept on the device.
- **Contact details** are stored base64-encoded and decoded only when someone sends, so simple scrapers reading the
  page don't find them. The decoded values are checked: the number must be 11–15 digits, the email a valid address.
- **Input** is length-limited (name 100, message 2000), stripped of control characters, `<`, `>`, `javascript:` and
  inline handlers, then validated (the name allows letters in any script, spaces, `-`, `'`, `.`).
- **URLs** are built only with `encodeURIComponent` for every part: no injection into `wa.me` or Gmail links.
- **New windows** open with `noopener,noreferrer`, so the opened page gets no handle back to this one.
- **Spam:** a hidden honeypot field, a simple pattern check, and a rate limit of 3 sends per minute. Validation runs
  first, so typos don't use up sends.

These checks run in the visitor's browser. They keep the text clean and stop casual abuse. They are not a server-side
control. Nothing reaches a server, so there is nothing more to protect there.

## Links

External links use `target="_blank"` with `rel="noopener noreferrer"`.

## Dependencies

`package-lock.json` is committed, so installs are reproducible. Run `npm audit` before releases.

## Reporting a vulnerability

Please report security issues privately through the contact options on the site rather than in a public issue.
