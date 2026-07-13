"use client";

import { useState } from "react";
import { resources } from "../data/resources";

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function Ticket({ item, index }) {
  const [tearing, setTearing] = useState(false);
  const href = item.paymentLink ? item.paymentLink : item.file;
  const isPaid = Boolean(item.paymentLink);

  function handleClick(e) {
    e.preventDefault();
    if (tearing) return;
    setTearing(true);
    setTimeout(() => {
      if (isPaid) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        const link = document.createElement("a");
        link.href = href;
        link.setAttribute("download", "");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      setTearing(false);
    }, 420);
  }

  return (
    <div className="ticket" style={{ "--reveal-delay": `${Math.min(index, 5) * 0.06}s` }}>
      <div className="ticket-main">
        <div className="ticket-title">{item.title}</div>
        <div className="ticket-desc">{item.description}</div>
        <div className="ticket-meta">
          PDF · {item.size}
          <span className={`ticket-price${isPaid ? " paid" : ""}`}>{item.price}</span>
        </div>
      </div>
      <a
        className={`ticket-stub${tearing ? " tearing" : ""}`}
        href={href}
        onClick={handleClick}
      >
        <DownloadIcon />
        <span>{isPaid ? "Buy & Get" : "Get PDF"}</span>
      </a>
    </div>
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
          items.map((item, i) => <Ticket key={item.title} item={item} index={i} />)
        )}
      </div>
    </section>
  );
}

export default function Page() {
  const [filter, setFilter] = useState("all");

  const jobs = resources.filter((r) => r.category === "jobs");
  const course = resources.filter((r) => r.category === "course");

  return (
    <>
      <div className="bg-texture" />
      <div className="wrap">
        <header className="hero">
          <div className="header-top">
            <a
              className="header-profile"
              href="https://www.instagram.com/qajobs_with_prakruti"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="avatar">
                {/* Replace /public/avatar.jpg with your Instagram DP */}
                <img src="/avatar.jpg" alt="qajobs_with_prakruti" />
              </span>
              <span className="header-handle">@qajobs_with_prakruti</span>
            </a>
          </div>
          <div className="eyebrow">Free &amp; paid downloads</div>
          <h1>
            Grab your <span>PDFs</span> — jobs, resumes &amp; course notes.
          </h1>
          <p>
            Everything I share on Instagram, in one place. Free resources download
            instantly, paid ones go through secure checkout.
          </p>
        </header>

        <nav className="tabs">
          <button
            className={`tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`tab ${filter === "jobs" ? "active" : ""}`}
            onClick={() => setFilter("jobs")}
          >
            Jobs &amp; Resume Kit
          </button>
          <button
            className={`tab ${filter === "course" ? "active" : ""}`}
            onClick={() => setFilter("course")}
          >
            Frontend Course Notes
          </button>
        </nav>

        {(filter === "all" || filter === "jobs") && (
          <Section id="jobs" title="Jobs & Resume Kit" items={jobs} />
        )}
        {(filter === "all" || filter === "course") && (
          <Section id="course" title="Frontend Course Notes" items={course} />
        )}

        <footer>
          <div>Made for the community. Share the link, not the files.</div>
          <a
            className="handle"
            href="https://www.instagram.com/qajobs_with_prakruti"
            target="_blank"
            rel="noopener noreferrer"
          >
            @qajobs_with_prakruti
          </a>
        </footer>
      </div>
    </>
  );
}
