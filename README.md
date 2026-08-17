# PDF Downloads Site (Next.js)

A downloads page for your Instagram followers — free PDFs download instantly.
Paid ones show a UPI QR code; buyer pays you directly (no gateway, no KYC),
submits a short form with their UPI transaction ID, and gets the PDF emailed
to them automatically.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Configure

- `data/config.js` — your real UPI ID, payee name, and WhatsApp/Instagram
  handles (WhatsApp is only used on the Contact page now).
- `.env.local` — set `RESEND_API_KEY` (free at [resend.com](https://resend.com)),
  `FROM_EMAIL` on a domain you verified there, and optionally
  `ADMIN_NOTIFY_EMAIL` to get a notification for every claim.

## Add your own PDFs

Open `data/resources.js`. Each item looks like this:

```js
{
  title: "Fresher Resume Template",
  description: "Clean one-page format for 0–1 yr experience.",
  category: "jobs",       // "jobs" or "course"
  file: "/pdfs/resume-template-fresher.pdf",
  size: "180 KB",
  price: "Free",
}
```

**Free item:** put the PDF file in `public/pdfs/`, set `file` to match, set `price` to `"Free"`.

**Paid item:** put the PDF in `public/pdfs/` and set a `price` like `"₹99"`. The
"Pay via UPI" button opens a QR modal — after paying, the buyer fills in
name, email, phone, and their UPI transaction ID, and `app/api/claim/route.js`
emails them the `file` link automatically.

## How the paid flow works

1. Buyer taps "Pay via UPI" → scans the QR or opens their UPI app directly.
2. They pay you — money lands straight in your account, nothing routes
   through this site.
3. They fill in the claim form with their UPI transaction ID.
4. `/api/claim` emails them the PDF link via Resend, and (if
   `ADMIN_NOTIFY_EMAIL` is set) emails you the transaction ID to spot-check
   in your UPI app.

There's no gateway confirming payment automatically — that's the trade-off
for skipping KYC. Spot-check transaction IDs occasionally, or keep PDFs
somewhere revocable if you outgrow the trust-based model.

## Deploy it (free, easiest path: Vercel)

1. Push this folder to a GitHub repo (create one at github.com/new, then:
   ```bash
   git init
   git add .
   git commit -m "initial site"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. Go to vercel.com → Sign up/log in with GitHub → "Add New Project" → pick this repo
3. Add the same environment variables from `.env.local` in the project settings
4. Leave all other settings as default (Vercel auto-detects Next.js) → Deploy
5. You'll get a live URL like `pdf-downloads.vercel.app` in about a minute

Every time you push a change to GitHub, Vercel redeploys automatically.
