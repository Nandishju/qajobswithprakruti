"use client";

import { useState } from "react";
import "./course.css";
import {
  courseConfig,
  forYou,
  notForYou,
  highlights,
  roadmap,
  faqs,
} from "../../data/playwrightCourse";
import Link from "next/link";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.38a9.94 9.94 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-9.84-10.01-9.84zm0 18.15h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.15 8.15 0 0 1-1.26-4.35c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.67 8.16 8.17s-3.67 8.18-8.16 8.18zm4.48-6.12c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.51.11-.11.25-.28.37-.42.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.16 1.73 2.64 4.2 3.7.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export default function PlaywrightCoursePage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="pwc-page">
      {/* Sticky mini nav */}
      <div className="pwc-topbar">
        <Link href="/" className="pwc-topbar-brand">
          ← QA Jobs with Prakruti
        </Link>
        <a
          href={courseConfig.whatsappLink}
          className="pwc-topbar-cta"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon /> Ask a question
        </a>
      </div>

      {/* Hero */}
      <section className="pwc-hero">
        <span className="pwc-badge">New Batch — Seats Filling Fast</span>
        <h1>
          Master Playwright Automation{" "}
          <span className="pwc-accent">with JavaScript</span>
        </h1>
        <p className="pwc-sub">
          From zero to job-ready. Live coding every session, a real end-to-end
          project, and doubt support — taught by a working frontend engineer who
          knows what interviewers actually ask.
        </p>
        <div className="pwc-hero-actions">
          <a
            href={courseConfig.whatsappLink}
            className="pwc-btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> Reserve Your Seat
          </a>
          <a href="#curriculum" className="pwc-btn-secondary">
            View Curriculum
          </a>
        </div>
        <div className="pwc-hero-stats">
          <div>
            <strong>{courseConfig.durationWeeks}</strong>
            <span>Weeks</span>
          </div>
          <div>
            <strong>{courseConfig.scheduleDay.replace("Every ", "")}</strong>
            <span>{courseConfig.sessionLength}/session</span>
          </div>
          <div>
            <strong>{courseConfig.seatsLeft}</strong>
            <span>Seats Left</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Recording Access</span>
          </div>
        </div>
      </section>

      {/* Is this for you */}
      <section className="pwc-section">
        <h2>Is This Batch For You?</h2>
        <div className="pwc-foryou-grid">
          <div className="pwc-foryou-card pwc-yes">
            <h3>✅ This IS for you if...</h3>
            <ul>
              {forYou.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="pwc-foryou-card pwc-no">
            <h3>❌ This is NOT for you if...</h3>
            <ul>
              {notForYou.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="pwc-section pwc-section-soft">
        <h2>What You'll Learn</h2>
        <p className="pwc-section-sub">
          A complete, practical curriculum — not just theory.
        </p>
        <div className="pwc-highlights-grid">
          {highlights.map((h) => (
            <div className="pwc-highlight-card" key={h.title}>
              <div className="pwc-highlight-icon">{h.icon}</div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section className="pwc-section" id="curriculum">
        <h2>{courseConfig.durationWeeks}-Week Roadmap</h2>
        <p className="pwc-section-sub">
          A clear week-by-week plan so you always know what's next.
        </p>
        <div className="pwc-roadmap">
          {roadmap.map((w) => (
            <div className="pwc-roadmap-card" key={w.week}>
              <div className="pwc-roadmap-head">
                <span className="pwc-roadmap-tag">{w.tag}</span>
                <span className="pwc-roadmap-week">{w.week}</span>
              </div>
              <h3>{w.title}</h3>
              <ul>
                {w.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Trainer */}
      <section className="pwc-section pwc-section-soft">
        <h2>Your Instructor</h2>
        <div className="pwc-trainer-card">
          <img
            src="/avatar.jpg"
            alt="Nandish J U"
            className="pwc-trainer-avatar"
          />
          <div>
            <h3>Nandish J U</h3>
            <p className="pwc-trainer-role">
              Senior Frontend Engineer · 8+ years experience
            </p>
            <p>
              Works on production banking-domain frontend systems day to day,
              and teaches automation the way it's actually used on real teams —
              not just textbook syntax. Runs the @{courseConfig.instagramHandle}{" "}
              community helping QA and frontend freshers break into tech.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pwc-section" id="pricing">
        <h2>Simple, Transparent Pricing</h2>
        <div className="pwc-price-card">
          <div className="pwc-price-badge">
            Early Bird — First {courseConfig.seatsTotal} Seats
          </div>
          <div className="pwc-price-row">
            <span className="pwc-price-now">{courseConfig.priceEarlyBird}</span>
            <span className="pwc-price-was">{courseConfig.priceRegular}</span>
          </div>
          <ul className="pwc-price-list">
            <li>
              ✓ {courseConfig.scheduleDay}, {courseConfig.sessionLength} live
              sessions
            </li>
            <li>
              ✓ Full {courseConfig.durationWeeks}-week curriculum, live coding
              every class
            </li>
            <li>✓ Real end-to-end Playwright project for your resume</li>
            <li>✓ Session recordings + complete notes and source code</li>
            <li>✓ WhatsApp doubt-support group</li>
            <li>✓ Interview questions & career guidance</li>
          </ul>
          <a
            href={courseConfig.whatsappLink}
            className="pwc-btn-primary pwc-btn-block"
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> Reserve Your Seat on WhatsApp
          </a>
          <p className="pwc-price-note">
            {courseConfig.seatsLeft} of {courseConfig.seatsTotal} early-bird
            seats left · Batch starts {courseConfig.batchStartDate}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="pwc-section pwc-section-soft">
        <h2>Frequently Asked Questions</h2>
        <div className="pwc-faq-list">
          {faqs.map((f, idx) => (
            <div className="pwc-faq-item" key={f.q}>
              <button
                className="pwc-faq-q"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                {f.q}
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && <p className="pwc-faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="pwc-final-cta">
        <h2>Seats are limited to keep this batch hands-on.</h2>
        <a
          href={courseConfig.whatsappLink}
          className="pwc-btn-primary"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon /> Message on WhatsApp to Enroll
        </a>
      </section>
    </div>
  );
}
