// ---- EDIT THIS LIST TO ADD YOUR OWN PDFs ----
//
// For a FREE download:
//   Put the PDF in /public/pdfs/ and set "file" to its path, set price to "Free".
//
// For a PAID item:
//   Set "price" to something like "₹99". The button now opens WhatsApp with a
//   prefilled "I want to buy <title>" message (using siteConfig.whatsappNumber)
//   instead of a UPI QR flow — you close the sale and share the PDF manually.
//   - Optional: set "originalPrice" (e.g. "₹199") to show a strikethrough
//     price and a "Save X%" badge. Leave it "" for no discount shown.
//
// PREVIEW IMAGE (thumbnail):
//   Put a screenshot/image of the PDF's first page in /public/previews/
//   and set "thumbnail" to its path, e.g. "/previews/resume-template.png".
//   Leave it empty ("") to show a placeholder icon instead.
//   Once a thumbnail is set, a "Preview" button appears on hover that opens
//   the image full-size.
//
// OPTIONAL EXTRAS:
//   tags: short label chips, e.g. ["Resume", "Fresher"] — leave [] to hide.
//   rating: a number like 4.8 — leave undefined/0 to hide the rating row.
//   reviewCount: number of reviews shown next to the rating.
//   isNew: true shows a "✦ New" badge on the preview image — leave false/omit to hide.
//
// category is "course" — job-listing resources were removed from the site.

export const resources = [
  {
    title: "HTML & CSS Fundamentals",
    description: "Batch 1 notes — layout, box model, flex/grid.",
    category: "course",
    thumbnail: "",
    file: "/pdfs/course-html-css.pdf",
    size: "540 KB",
    price: "₹99",
    originalPrice: "₹199",
    tags: ["HTML", "CSS"],
    rating: 4.8,
    reviewCount: 12,
  },
  {
    title: "JavaScript Essentials",
    description: "Batch 1 notes — DOM, events, async basics.",
    category: "course",
    thumbnail: "",
    file: "/pdfs/course-js-essentials.pdf",
    size: "610 KB",
    price: "₹99",
    originalPrice: "₹199",
    tags: ["JavaScript"],
    rating: 4.7,
    reviewCount: 9,
  },
  {
    title: "Portfolio Project Guide",
    description: "Structure for the portfolio-building module.",
    category: "course",
    thumbnail: "",
    file: "/pdfs/course-portfolio-guide.pdf",
    size: "320 KB",
    price: "₹149",
    originalPrice: "₹249",
    tags: ["Portfolio"],
    rating: 4.9,
    reviewCount: 6,
  },
];