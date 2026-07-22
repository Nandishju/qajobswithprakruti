// ---- EDIT THIS LIST TO ADD YOUR OWN PDFs ----
//
// For a FREE download:
//   Put the PDF in /public/pdfs/ and set "file" to its path, set price to "Free".
//
// For a PAID item:
//   Set "price" to something like "₹99".
//   - If "paymentLink" is empty, the button shows "Pay via UPI" and opens a QR
//     code modal (powered by data/config.js) — buyer pays you directly and
//     sends a screenshot on WhatsApp, no gateway needed.
//   - Once you have a real checkout link — from Razorpay Payment Links OR
//     Instamojo, either works the same way — paste it into "paymentLink" and
//     the button automatically switches to "Buy & Get" with instant checkout.
//
// category must be "jobs" or "course"

export const resources = [
  {
    title: "Fresher Resume Template",
    description: "Clean one-page format for 0–1 yr experience.",
    category: "jobs",
    file: "/pdfs/resume-template-fresher.pdf",
    paymentLink: "",
    size: "180 KB",
    price: "Free",
  },
  {
    title: "Bangalore Internship List",
    description: "Curated openings updated from the channel.",
    category: "jobs",
    file: "/pdfs/bangalore-internships.pdf",
    paymentLink: "",
    size: "210 KB",
    price: "Free",
  },
  {
    title: "Interview Prep Checklist",
    description: "What to prepare 48 hours before a screen.",
    category: "jobs",
    file: "/pdfs/interview-checklist.pdf",
    paymentLink: "",
    size: "95 KB",
    price: "Free",
  },
  {
    title: "HTML & CSS Fundamentals",
    description: "Batch 1 notes — layout, box model, flex/grid.",
    category: "course",
    file: "/pdfs/course-html-css.pdf",
    paymentLink: "",
    size: "540 KB",
    price: "₹99",
  },
  {
    title: "JavaScript Essentials",
    description: "Batch 1 notes — DOM, events, async basics.",
    category: "course",
    file: "/pdfs/course-js-essentials.pdf",
    paymentLink: "",
    size: "610 KB",
    price: "₹99",
  },
  {
    title: "Portfolio Project Guide",
    description: "Structure for the portfolio-building module.",
    category: "course",
    file: "/pdfs/course-portfolio-guide.pdf",
    paymentLink: "",
    size: "320 KB",
    price: "₹149",
  },
];