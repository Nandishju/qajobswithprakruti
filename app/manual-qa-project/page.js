"use client";

import "./mqa.css";
import SiteHeader from "../components/SiteHeader";
import CourseCanvasBg from "../components/CourseCanvasBg";
import {
  mqaConfig,
  mqaLearn,
  mqaGet,
  mqaWhoCanJoin,
  mqaWhyJoin,
  mqaAiFeatures,
} from "../../data/manualQaProject";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.38a9.94 9.94 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-9.84-10.01-9.84zm0 18.15h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.15 8.15 0 0 1-1.26-4.35c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.67 8.16 8.17s-3.67 8.18-8.16 8.18zm4.48-6.12c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.51.11-.11.25-.28.37-.42.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.16 1.73 2.64 4.2 3.7.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export default function ManualQaProjectPage() {
  return (
    <div className="mqa-page">
      <CourseCanvasBg />
      <SiteHeader activePath="/manual-qa-project" whatsappLink={mqaConfig.whatsappLink} ctaLabel="DM to enroll" />

      <section className="mqa-hero">

        <span className="mqa-badge">🚀 Live Project</span>
        <h1>Real-Time Manual QA <span className="mqa-accent">Project Experience</span></h1>
        <p className="mqa-sub">
          Gain practical industry experience by working on a real-time project and learn how QA
          teams work in software companies.
        </p>
        <div className="mqa-price-now">{mqaConfig.fee} <span>only</span></div>
        <a href={mqaConfig.whatsappLink} className="mqa-btn-primary" target="_blank" rel="noreferrer">
          <WhatsAppIcon /> DM to Enroll
        </a>
      </section>

      <section className="mqa-section">
        <div className="mqa-two-col">
          <div className="mqa-col-card">
            <h3>📖 What You'll Learn</h3>
            <ul>
              {mqaLearn.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="mqa-col-card mqa-col-violet">
            <h3>🎁 What You'll Get</h3>
            <ul>
              {mqaGet.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mqa-section mqa-section-soft">
        <div className="mqa-two-col">
          <div className="mqa-col-card mqa-col-green">
            <h3>👥 Who Can Join?</h3>
            <ul>
              {mqaWhoCanJoin.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="mqa-col-card">
            <h3>⭐ Why Join?</h3>
            <ul>
              {mqaWhyJoin.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mqa-section">
        <h2>AI Integrated · Smart QA Learning</h2>
        <div className="mqa-ai-grid">
          {mqaAiFeatures.map((f) => (
            <div className="mqa-ai-card" key={f.title}>
              <div className="mqa-ai-icon">🤖</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mqa-facts-strip">
        <div>
          <strong>{mqaConfig.fee}</strong>
          <span>Fee</span>
        </div>
        <div>
          <strong>{mqaConfig.sessions}</strong>
          <span>Sessions</span>
        </div>
        <div>
          <strong>{mqaConfig.timing}</strong>
          <span>Timing</span>
        </div>
      </section>

      <section className="mqa-final-cta">
        <h2>Start Your QA Journey Today</h2>
        <p>Learn · Practice · Grow — Build Skills, Gain Experience, Grow Your Career.</p>
        <a href={mqaConfig.whatsappLink} className="mqa-btn-primary" target="_blank" rel="noreferrer">
          <WhatsAppIcon /> DM to Enroll
        </a>
      </section>
    </div>
  );
}
