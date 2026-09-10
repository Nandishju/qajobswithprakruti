"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Logo from "./components/Logo";
import { resources } from "../data/resources";
import { testimonials } from "../data/testimonials";
import { siteConfig } from "../data/config";

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 6 6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
  const msg = encodeURIComponent(`Hi! I'd like to buy "${item.title}" (${item.price}).`);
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
  const isPaid = Boolean(item.price && item.price.trim().toLowerCase() !== "free");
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
    <div className="ticket-v" style={{ "--reveal-delay": `${Math.min(index, 5) * 0.06}s` }}>
      <div className={`ticket-preview ${item.category === "course" ? "icon-violet" : "icon-blue"}`}>
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={`${item.title} preview`} />
        ) : (
          <div className="ticket-preview-placeholder">
            <DocIcon />
            <span>Preview coming soon</span>
          </div>
        )}
        {discount > 0 && <span className="ticket-discount-badge">Save {discount}%</span>}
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
              <span key={tag} className="ticket-tag">{tag}</span>
            ))}
          </div>
        )}
        <div className="ticket-title">{item.title}</div>
        <div className="ticket-desc">{item.description}</div>
        {item.rating && (
          <div className="ticket-rating">
            <StarIcon />
            {item.rating.toFixed(1)}
            {item.reviewCount ? <span className="ticket-review-count">· {item.reviewCount} reviews</span> : null}
          </div>
        )}
        <div className="ticket-pricing">
          {item.originalPrice && discount > 0 && (
            <span className="ticket-price-original">{item.originalPrice}</span>
          )}
          <span className={`ticket-price${isPaid ? " paid" : ""}`}>{item.price}</span>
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
          <button className="lightbox-close" onClick={() => setPreviewOpen(false)} aria-label="Close preview">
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
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 22, height: 22 }}>
      <path d="M7.17 6C4.87 8.06 3.5 10.8 3.5 14.03c0 3.2 2.06 5.47 4.6 5.47 2.3 0 3.9-1.7 3.9-3.85 0-2-1.4-3.5-3.2-3.5-.35 0-.7.05-.9.15.35-2 1.9-3.8 3.9-4.9L7.17 6Zm10 0c-2.3 2.06-3.67 4.8-3.67 8.03 0 3.2 2.06 5.47 4.6 5.47 2.3 0 3.9-1.7 3.9-3.85 0-2-1.4-3.5-3.2-3.5-.35 0-.7.05-.9.15.35-2 1.9-3.8 3.9-4.9L17.17 6Z" />
    </svg>
  );
}

function TestimonialCard({ item, index = 0 }) {
  const [ref, visible] = useRevealOnScroll();
  return (
    <div
      ref={ref}
      className={`testimonial-card${visible ? " testimonial-card-visible" : ""}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function NavIcon({ type }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    courses: (<>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
      <path d="M4 5.5v15" />
      <path d="M8 7h8M8 11h6" />
    </>),
    downloads: (<>
      <path d="M12 3v11" />
      <path d="m8 10 4 4 4-4" />
      <path d="M5 20h14" />
    </>),
    reviews: (<>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" />
    </>),
    contact: (<>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>),
    instagram: (<>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>),
  };

  return <svg {...common} aria-hidden="true">{icons[type]}</svg>;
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

const courseCards = [
  {
    href: "/playwright-course",
    icon: "🎭",
    accent: "violet",
    badge: "New Batch Open",
    title: "Playwright with JavaScript",
    sub: "Live project automation course, from zero to a job-ready portfolio.",
    meta: [
      { label: "Sessions", value: "10 Live Sessions" },
      { label: "Price", value: "₹2,999" },
    ],
  },
  {
    href: "/api-testing-course",
    icon: "🔌",
    accent: "amber",
    badge: "August Offer",
    title: "API Testing Live Course",
    sub: "Postman to advanced — request chaining, auth, and a real API project.",
    meta: [
      { label: "Sessions", value: "5 Live Sessions" },
      { label: "Price", value: "₹1,299" },
    ],
  },
  {
    href: "/manual-qa-project",
    icon: "🐞",
    accent: "green",
    badge: "Live Project",
    title: "Real-Time Manual QA Project",
    sub: "AI-integrated testing workflow — test cases, defects, and sprint practice.",
    meta: [
      { label: "Sessions", value: "7 Live Sessions" },
      { label: "Price", value: "₹999" },
    ],
  },
];

function CourseBanner() {
  return (
    <div className="courses-grid">
      {courseCards.map((c, i) => (
        <CourseCard key={c.href} c={c} index={i} />
      ))}
    </div>
  );
}

function CourseCard({ c, index }) {
  const [ref, visible] = useRevealOnScroll();
  const cardRef = useRef(null);

  function handleMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    el.style.transform = `translateY(-3px) rotateX(${y}deg) rotateY(${x}deg)`;
  }

  function handleLeave() {
    const el = cardRef.current;
    if (el) el.style.transform = "";
  }

  return (
    <div
      ref={ref}
      className={`course-card-reveal${visible ? " course-card-reveal-visible" : ""}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <Link
        href={c.href}
        className={`course-banner accent-${c.accent}`}
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="course-banner-glow" />
        <div className="course-banner-top">
          <span className="course-banner-icon">{c.icon}</span>
          <span className="course-banner-badge">{c.badge}</span>
        </div>
        <h2 className="course-banner-title">{c.title}</h2>
        <p className="course-banner-sub">{c.sub}</p>
        <div className="course-banner-meta">
          {c.meta.map((m) => (
            <div className="course-banner-meta-item" key={m.label}>
              <span className="course-banner-meta-label">{m.label}</span>
              <span className="course-banner-meta-value">{m.value}</span>
            </div>
          ))}
        </div>
        <div className="course-banner-cta">
          Explore the course <ArrowIcon />
        </div>
      </Link>
    </div>
  );
}

function TopNav({ onNav }) {
  return (
    <nav className="topnav">
      <div className="topnav-brand">
        <Logo size={30} />
        <span className="topnav-brand-text">
          <span className="topnav-name">{siteConfig.siteName}</span>
          <span className="topnav-sub">{siteConfig.brandSub}</span>
        </span>
      </div>
      <div className="topnav-links">
        <button className="topnav-link" onClick={() => onNav("courses")}>
          <span>Courses</span>
        </button>
        {/* <button className="topnav-link" onClick={() => onNav("downloads")}>
          <span>Downloads</span>
        </button> */}
        <button className="topnav-link" onClick={() => onNav("reviews")}>
          <span>Reviews</span>
        </button>
        <Link className="topnav-link" href="/contact">
          <span>Contact Us</span>
        </Link>
        <a
          className="topnav-cta"
          href="https://www.instagram.com/qajobs_with_prakruti"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* <NavIcon type="instagram" /> */}
          <span>Instagram</span>
        </a>
      </div>
    </nav>
  );
}

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];
    let width, height;

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      const count = Math.min(60, Math.floor((width * height) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(88, 166, 255, ${0.14 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = "rgba(188, 140, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

function WaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let width, height;
    let t = 0;

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }

    function drawWave(offset, amplitude, color, speed) {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 6) {
        const y =
          height / 2 +
          Math.sin(x * 0.012 + t * speed + offset) * amplitude +
          Math.sin(x * 0.004 + t * speed * 0.6) * amplitude * 0.4;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      drawWave(0, height * 0.16, "rgba(88, 166, 255, 0.16)", 0.012);
      drawWave(2, height * 0.12, "rgba(188, 140, 255, 0.14)", 0.016);
      drawWave(4, height * 0.09, "rgba(63, 185, 80, 0.10)", 0.02);
      t += 1;
      raf = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="wave-canvas" />;
}

const whyFeatures = [
  { icon: "🖥️", title: "Live Interactive Sessions", desc: "Every class is live — ask questions, get unstuck, and code along in real time." },
  { icon: "🏗️", title: "Real-Time Projects", desc: "You build actual working projects, not just watch slides — the same way teams work." },
  { icon: "🐞", title: "Live API & Manual QA Testing", desc: "Hands-on Postman, API chaining, and manual QA workflows used in real companies." },
  { icon: "🎤", title: "Mock Interviews", desc: "Practice explaining your projects out loud before it counts in a real interview." },
  { icon: "💼", title: "Placement & Internship Support", desc: "Resume guidance, referrals, and support that continues after the course ends." },
  { icon: "🤖", title: "AI-Integrated Learning", desc: "Learn to use AI tools for test case generation and debugging — not just theory." },
];

function useRevealOnScroll() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

function WhyChooseSection() {
  return (
    <section className="why-section" id="why-section">
      <WaveCanvas />
      <div className="why-section-content">
        <div className="group-head">
          <h2>Not just theory — everything is practical</h2>
          <span className="group-count">Live · Hands-on · Job-focused</span>
        </div>
        <div className="why-grid">
          {whyFeatures.map((f, i) => (
            <WhyCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyCard({ feature, index }) {
  const [ref, visible] = useRevealOnScroll();
  return (
    <div
      ref={ref}
      className={`why-card${visible ? " why-card-visible" : ""}`}
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div className="why-card-icon">{feature.icon}</div>
      <h3>{feature.title}</h3>
      <p>{feature.desc}</p>
    </div>
  );
}

export default function Page() {


  function onNav(target) {
    setTimeout(() => {
      const idMap = { reviews: "reviews-section", courses: "courses-section", downloads: "downloads-section" };
      document.getElementById(idMap[target] || "downloads-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <>
      <div className="bg-texture" />
      <TopNav onNav={onNav} />
      <div className="wrap">
        <header className="hero">
          <ParticleCanvas />
          <div className="eyebrow">
            🎓 Live, practical courses · QA · Automation
          </div>
          <h1>
            Learn by building — <span>live courses</span>, real projects, real interviews.
          </h1>
          <p>
            {siteConfig.siteName} runs hands-on batches taught live, with real-time projects,
            mock interviews, and placement support — not just recorded theory.
          </p>
          {siteConfig.socialProofText && (
            <div className="hero-social-proof">{siteConfig.socialProofText}</div>
          )}
        </header>

        <div id="courses-section" />
        <CourseBanner />

        <div id="downloads-section" />
        <WhyChooseSection />
        {/* Course Notes & Resources — kept but hidden; flip to true to bring it back */}
        {false && <Section id="course" title="Course Notes & Resources" items={resources} />}

        <section className="testimonials" id="reviews-section">
          <div className="group-head">
            <h2>What students say</h2>
            <span className="group-count">{testimonials.length} reviews</span>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item, i) => (
              <TestimonialCard key={item.quote} item={item} index={i} />
            ))}
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-brand">
            <div className="footer-name">{siteConfig.siteName} <span className="footer-sub">{siteConfig.brandSub}</span></div>
            <div className="footer-tagline">{siteConfig.tagline}</div>
          </div>
          <div className="footer-links">
            <button className="footer-link" onClick={() => onNav("downloads")}>Downloads</button>
            <Link className="footer-link" href="/playwright-course">Courses</Link>
            <button className="footer-link" onClick={() => onNav("reviews")}>Reviews</button>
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
            <Link className="footer-link" href="/contact">Contact Us</Link>
            <Link className="footer-link" href="/privacy-policy">Privacy Policy</Link>
            <Link className="footer-link" href="/terms">Terms &amp; Conditions</Link>
            <Link className="footer-link" href="/refund-policy">Refund Policy</Link>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} {siteConfig.siteName}. Made for the community — share the link, not the files.
          </div>
        </footer>
      </div>
    </>
  );
}
