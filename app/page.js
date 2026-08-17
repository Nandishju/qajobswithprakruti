"use client";

import { useState } from "react";
import Link from "next/link";
import { resources } from "../data/resources";
import { testimonials } from "../data/testimonials";
import { siteConfig } from "../data/config";

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M18 6 6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7-5.4-4.7 7.1-.6L12 2.5Z" />
    </svg>
  );
}

function discountPercent(price, originalPrice) {
  const p = Number(priceToAmount(price));
  const o = Number(priceToAmount(originalPrice));
  if (!o || o <= p) return 0;
  return Math.round(((o - p) / o) * 100);
}

function priceToAmount(price) {
  const digits = (price || "").replace(/[^\d]/g, "");
  return digits || "0";
}

function buyWhatsappLink(item) {
  const msg = encodeURIComponent(
    `Hi! I'd like to buy "${item.title}" (${item.price}).`,
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}

function triggerDownload(fileHref) {
  const link = document.createElement("a");
  link.href = fileHref;
  link.setAttribute("download", "");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function Ticket({ item, index }) {
  const [tearing, setTearing] = useState(false);

  const [previewOpen, setPreviewOpen] = useState(false);
  const isPaid = Boolean(
    item.price && item.price.trim().toLowerCase() !== "free",
  );
  const href = isPaid ? buyWhatsappLink(item) : item.file;

  function handleClick(e) {
    if (isPaid) return; // let the WhatsApp link open normally
    e.preventDefault();
    if (tearing) return;

    setTearing(true);
    setTimeout(() => {
      triggerDownload(item.file);
      setTearing(false);
    }, 420);
  }

  function stubLabel() {
    if (isPaid) return "Message to Buy";
    return "Get PDF";
  }

  const discount = discountPercent(item.price, item.originalPrice);

  return (
    <div
      className="ticket-v"
      style={{ "--reveal-delay": `${Math.min(index, 5) * 0.06}s` }}
    >
      <div
        className={`ticket-preview ${item.category === "course" ? "icon-violet" : "icon-blue"}`}
      >
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={`${item.title} preview`} />
        ) : (
          <div className="ticket-preview-placeholder">
            <DocIcon />
            <span>Preview coming soon</span>
          </div>
        )}
        {discount > 0 && (
          <span className="ticket-discount-badge">Save {discount}%</span>
        )}
        {item.isNew && <span className="ticket-new-badge">✦ New</span>}
        {item.thumbnail && (
          <button
            type="button"
            className="ticket-preview-btn"
            onClick={() => setPreviewOpen(true)}
          >
            <EyeIcon /> Preview
          </button>
        )}
      </div>
      <div className="ticket-v-body">
        {item.tags && item.tags.length > 0 && (
          <div className="ticket-tags">
            {item.tags.map((tag) => (
              <span key={tag} className="ticket-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="ticket-title">{item.title}</div>
        <div className="ticket-desc">{item.description}</div>
        {item.rating && (
          <div className="ticket-rating">
            <StarIcon />
            {item.rating.toFixed(1)}
            {item.reviewCount ? (
              <span className="ticket-review-count">
                · {item.reviewCount} reviews
              </span>
            ) : null}
          </div>
        )}
        <div className="ticket-pricing">
          {item.originalPrice && discount > 0 && (
            <span className="ticket-price-original">{item.originalPrice}</span>
          )}
          <span className={`ticket-price${isPaid ? " paid" : ""}`}>
            {item.price}
          </span>
        </div>
        <div className="ticket-meta">PDF · {item.size}</div>
      </div>
      <a
        className={`ticket-v-btn${tearing ? " tearing" : ""}`}
        href={href}
        onClick={handleClick}
        target={isPaid ? "_blank" : undefined}
        rel={isPaid ? "noopener noreferrer" : undefined}
      >
        <DownloadIcon />
        <span>{stubLabel()}</span>
      </a>

      {previewOpen && (
        <div className="lightbox-overlay" onClick={() => setPreviewOpen(false)}>
          <button
            className="lightbox-close"
            onClick={() => setPreviewOpen(false)}
            aria-label="Close preview"
          >
            <CloseIcon />
          </button>
          <img
            className="lightbox-img"
            src={item.thumbnail}
            alt={`${item.title} full preview`}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function QuoteMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ width: 22, height: 22 }}
    >
      <path d="M7.17 6C4.87 8.06 3.5 10.8 3.5 14.03c0 3.2 2.06 5.47 4.6 5.47 2.3 0 3.9-1.7 3.9-3.85 0-2-1.4-3.5-3.2-3.5-.35 0-.7.05-.9.15.35-2 1.9-3.8 3.9-4.9L7.17 6Zm10 0c-2.3 2.06-3.67 4.8-3.67 8.03 0 3.2 2.06 5.47 4.6 5.47 2.3 0 3.9-1.7 3.9-3.85 0-2-1.4-3.5-3.2-3.5-.35 0-.7.05-.9.15.35-2 1.9-3.8 3.9-4.9L17.17 6Z" />
    </svg>
  );
}

function TestimonialCard({ item }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-quote-mark">
        <QuoteMark />
      </div>
      <p className="testimonial-quote">{item.quote}</p>
      <div className="testimonial-meta">
        <span className="testimonial-name">{item.name}</span>
        <span className="testimonial-context">{item.context}</span>
      </div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: 15, height: 15 }}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function Section({ id, title, items }) {
  return (
    <section className="group" data-cat={id}>
      <div className="group-head">
        <h2>{title}</h2>
        <span className="group-count">
          {items.length} file{items.length === 1 ? "" : "s"}
        </span>
      </div>
      <div className="grid">
        {items.length === 0 ? (
          <div className="empty-note">
            No PDFs added yet — edit data/resources.js to add some.
          </div>
        ) : (
          items.map((item, i) => (
            <Ticket key={item.title} item={item} index={i} />
          ))
        )}
      </div>
    </section>
  );
}

function CourseBanner() {
  return (
    <Link href="/playwright-course" className="course-banner">
      <div className="course-banner-glow" />
      <div className="course-banner-badge">🎭 New Batch Open</div>
      <h2 className="course-banner-title">
        Playwright with JavaScript — Live Project Course
      </h2>
      <p className="course-banner-sub">
        6 weeks · Live every Saturday · Real end-to-end project · Interview prep
        included
      </p>
      <div className="course-banner-cta">
        Explore the course <ArrowIcon />
      </div>
    </Link>
  );
}

function TopNav({ onNav }) {
  return (
    <nav className="topnav">
      <div className="topnav-brand">
        <span className="topnav-avatar">
          <img src="/avatar.jpg" alt={siteConfig.siteName} />
        </span>
        <span className="topnav-name">{siteConfig.siteName}</span>
      </div>
      <div className="topnav-links">
        <button className="topnav-link" onClick={() => onNav("downloads")}>
          Downloads
        </button>
        <Link className="topnav-link" href="/playwright-course">
          Courses
        </Link>
        <button className="topnav-link" onClick={() => onNav("reviews")}>
          Reviews
        </button>
        <a
          className="topnav-cta"
          href="https://www.instagram.com/qajobs_with_prakruti"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
      </div>
    </nav>
  );
}

export default function Page() {
  const SHOW_RESOURCES = false;
  function onNav(target) {
    setTimeout(() => {
      const id = target === "reviews" ? "reviews-section" : "downloads-section";
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <>
      <div className="bg-texture" />
      <TopNav onNav={onNav} />
      <div className="wrap">
        <header className="hero">
          <div className="eyebrow">
            Free &amp; paid downloads · {resources.length} resources
          </div>
          <h1>
            Grab your <span>PDFs</span> — resume templates &amp; course notes.
          </h1>
          <p>
            Everything I share on Instagram, in one place. Free resources
            download instantly, paid ones are a quick WhatsApp message away.
          </p>
          {siteConfig.socialProofText && (
            <div className="hero-social-proof">
              {siteConfig.socialProofText}
            </div>
          )}
        </header>

        <CourseBanner />

        <div id="downloads-section" />
        {SHOW_RESOURCES && (
          <Section
            id="course"
            title="Course Notes & Resources"
            items={resources}
          />
        )}

        <section className="testimonials" id="reviews-section">
          <div className="group-head">
            <h2>What students say</h2>
            <span className="group-count">{testimonials.length} reviews</span>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <TestimonialCard key={item.quote} item={item} />
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-brand">
            <div className="footer-name">{siteConfig.siteName}</div>
            <div className="footer-tagline">{siteConfig.tagline}</div>
          </div>
          <div className="footer-links">
            <button className="footer-link" onClick={() => onNav("downloads")}>
              Downloads
            </button>
            <Link className="footer-link" href="/playwright-course">
              Courses
            </Link>
            <button className="footer-link" onClick={() => onNav("reviews")}>
              Reviews
            </button>
            <a
              className="footer-link"
              href="https://www.instagram.com/qajobs_with_prakruti"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
          <div className="footer-links">
            <Link className="footer-link" href="/contact">
              Contact Us
            </Link>
            <Link className="footer-link" href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="footer-link" href="/terms">
              Terms &amp; Conditions
            </Link>
            <Link className="footer-link" href="/refund-policy">
              Refund Policy
            </Link>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} {siteConfig.siteName}. Made for the
            community — share the link, not the files.
          </div>
        </footer>
      </div>
    </>
  );
}
