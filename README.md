# PDF Downloads Site (Next.js)

A downloads page for your Instagram followers — free PDFs download instantly,
paid ones route to your Instamojo checkout link.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Add your own PDFs

Open `data/resources.js`. Each item looks like this:

```js
{
  title: "Fresher Resume Template",
  description: "Clean one-page format for 0–1 yr experience.",
  category: "jobs",       // "jobs" or "course"
  file: "/pdfs/resume-template-fresher.pdf",
  paymentLink: "",        // leave empty for free items
  size: "180 KB",
  price: "Free",
}
```

**Free item:** put the PDF file in `public/pdfs/`, set `file` to match, leave `paymentLink` empty.

**Paid item:** create the product on Instamojo, copy the payment link it gives you into
`paymentLink`, and set a `price` like `"₹99"`. You don't need to upload the PDF here at
all for paid items — Instamojo hosts and delivers it after checkout.

Update the Instagram handle in `app/page.js` (search for `@your.instagram.handle`).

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
3. Leave all settings as default (Vercel auto-detects Next.js) → Deploy
4. You'll get a live URL like `pdf-downloads.vercel.app` in about a minute

Every time you push a change to GitHub, Vercel redeploys automatically.
