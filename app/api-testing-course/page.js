"use client";

import "./atc.css";
import SiteHeader from "../components/SiteHeader";
import CourseCanvasBg from "../components/CourseCanvasBg";
import { apiCourseConfig, apiHighlights, apiTopics, apiPerfectFor } from "../../data/apiTestingCourse";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.38a9.94 9.94 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-9.84-10.01-9.84zm0 18.15h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.15 8.15 0 0 1-1.26-4.35c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.67 8.16 8.17s-3.67 8.18-8.16 8.18zm4.48-6.12c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.51.11-.11.25-.28.37-.42.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.16 1.73 2.64 4.2 3.7.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export default function ApiTestingCoursePage() {
  return (
    <div className="atc-page">
      <CourseCanvasBg />
      <SiteHeader activePath="/api-testing-course" whatsappLink={apiCourseConfig.whatsappLink} ctaLabel="DM to enroll" />

      <section className="atc-hero">

        <span className="atc-badge">📣 {apiCourseConfig.offerLabel}</span>
        <h1>API Testing <span className="atc-accent">Live Course</span></h1>
        <p className="atc-sub">Learn. Practice. Get Hired.</p>

        <div className="atc-price-block">
          <div className="atc-price-now">{apiCourseConfig.offerPrice}<span>/- only</span></div>
          <div className="atc-price-was">{apiCourseConfig.regularPrice}/-</div>
          <span className="atc-price-tag">Limited-time offer</span>
        </div>

        <a href={apiCourseConfig.whatsappLink} className="atc-btn-primary" target="_blank" rel="noreferrer">
          <WhatsAppIcon /> DM "{apiCourseConfig.enrollKeyword}" to Enroll Now!
        </a>

        <div className="atc-highlights-row">
          {apiHighlights.map((h) => (
            <div className="atc-highlight-chip" key={h.title}>
              <div className="atc-highlight-icon">{h.icon}</div>
              <div className="atc-highlight-title">{h.title}</div>
              <div className="atc-highlight-desc">{h.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="atc-section">
        <h2>Topics Covered</h2>
        <div className="atc-topics-grid">
          {apiTopics.map((t) => (
            <div className="atc-topic-item" key={t.title}>
              <div className="atc-topic-dot" />
              <div>
                <div className="atc-topic-title">{t.title}</div>
                <div className="atc-topic-desc">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="atc-section atc-section-soft">
        <h2>Perfect For</h2>
        <div className="atc-tags-row">
          {apiPerfectFor.map((p) => (
            <span className="atc-tag-pill" key={p}>{p}</span>
          ))}
        </div>
      </section>

      <section className="atc-final-cta">
        <div className="atc-price-block">
          <div className="atc-price-now">{apiCourseConfig.offerPrice}<span>/- only</span></div>
          <div className="atc-price-was">{apiCourseConfig.regularPrice}/-</div>
        </div>
        <a href={apiCourseConfig.whatsappLink} className="atc-btn-primary" target="_blank" rel="noreferrer">
          <WhatsAppIcon /> DM "{apiCourseConfig.enrollKeyword}" to Enroll Now!
        </a>
        <p className="atc-final-note">Practical Learning · Industry-Relevant Skills · Boost Your Career</p>
      </section>
    </div>
  );
}
