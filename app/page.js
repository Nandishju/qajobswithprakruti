"use client";

import { useState } from "react";
import { resources } from "../data/resources";
import { testimonials } from "../data/testimonials";
import { upiConfig } from "../data/config";
import { jobs as jobLinks, lastUpdated } from "../data/jobs";

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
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

function priceToAmount(price) {
  const digits = (price || "").replace(/[^\d]/g, "");
  return digits || "0";
}

function triggerDownload(fileHref) {
  const link = document.createElement("a");
  link.href = fileHref;
  link.setAttribute("download", "");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function Ticket({ item, index, onRequestUpi }) {
  const [tearing, setTearing] = useState(false);
  const [paying, setPaying] = useState(false);
  const isPaid = Boolean(item.price && item.price.trim().toLowerCase() !== "free");
  const hasRazorpayCheckout = isPaid && Boolean(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);
  const hasPaymentLink = isPaid && !hasRazorpayCheckout && Boolean(item.paymentLink);
  const needsUpiFallback = isPaid && !hasRazorpayCheckout && !item.paymentLink;
  const href = hasPaymentLink ? item.paymentLink : item.file;

  async function payWithRazorpay() {
    setPaying(true);
    try {
      const amount = priceToAmount(item.price);
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, title: item.title }),
      });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error || "Could not start checkout");

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "QA Jobs with Prakruti",
        description: item.title,
        order_id: order.id,
        handler: async function (response) {
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const result = await verifyRes.json();
          if (result.valid) {
            triggerDownload(item.file);
          } else {
            alert("Payment verification failed. If money was deducted, contact us on WhatsApp with your payment ID.");
          }
          setPaying(false);
        },
        modal: {
          ondismiss: function () {
            setPaying(false);
          },
        },
        config: {
          display: {
            blocks: {
              upi_block: {
                name: "Pay via UPI",
                instruments: [{ method: "upi" }],
              },
            },
            sequence: ["block.upi_block", "block.other"],
            preferences: { show_default_blocks: true },
          },
        },
        theme: { color: "#58A6FF" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong starting checkout. Please try again.");
      setPaying(false);
    }
  }

  function handleClick(e) {
    e.preventDefault();
    if (tearing || paying) return;

    if (hasRazorpayCheckout) {
      payWithRazorpay();
      return;
    }

    if (needsUpiFallback) {
      onRequestUpi(item);
      return;
    }

    setTearing(true);
    setTimeout(() => {
      if (hasPaymentLink) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        triggerDownload(href);
      }
      setTearing(false);
    }, 420);
  }

  function stubLabel() {
    if (hasRazorpayCheckout) return paying ? "Opening..." : "Buy Now";
    if (needsUpiFallback) return "Pay via UPI";
    if (isPaid) return "Buy & Get";
    return "Get PDF";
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
        href={hasRazorpayCheckout ? undefined : href}
        onClick={handleClick}
      >
        <DownloadIcon />
        <span>{stubLabel()}</span>
      </a>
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function JobLinkCard({ job, index }) {
  return (
    <a
      className="job-card"
      href={job.link}
      target="_blank"
      rel="noopener noreferrer"
      style={{ "--reveal-delay": `${Math.min(index, 6) * 0.05}s` }}
    >
      <div className="job-card-main">
        <div className="job-title">{job.title}</div>
        <div className="job-company">{job.company}</div>
        <div className="job-location">{job.location}</div>
      </div>
      <div className="job-apply">
        Apply <ArrowIcon />
      </div>
    </a>
  );
}


function Section({ id, title, items, onRequestUpi }) {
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
            <Ticket key={item.title} item={item} index={i} onRequestUpi={onRequestUpi} />
          ))
        )}
      </div>
    </section>
  );
}

function UpiModal({ item, onClose }) {
  if (!item) return null;

  const amount = priceToAmount(item.price);
  const note = encodeURIComponent(item.title);
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiConfig.upiId)}&pn=${encodeURIComponent(
    upiConfig.payeeName
  )}&am=${amount}&cu=INR&tn=${note}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
    upiLink
  )}`;
  const whatsappMsg = encodeURIComponent(
    `Hi! I paid ₹${amount} for "${item.title}" via UPI. Sharing payment screenshot here.`
  );
  const whatsappLink = `https://wa.me/${upiConfig.whatsappNumber}?text=${whatsappMsg}`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>
        <div className="modal-eyebrow">Pay via UPI</div>
        <h3 className="modal-title">{item.title}</h3>
        <div className="modal-price">₹{amount}</div>

        <img className="modal-qr" src={qrSrc} alt="UPI QR code" width={180} height={180} />

        <a className="modal-upi-btn" href={upiLink}>
          Open in UPI app
        </a>

        <p className="modal-steps">
          1. Scan the QR or tap above to pay in GPay / PhonePe / Paytm
          <br />
          2. Screenshot the payment confirmation
          <br />
          3. Send it to WhatsApp below — you'll get the PDF right after
        </p>

        <a
          className="modal-whatsapp-btn"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Send payment proof on WhatsApp
        </a>
      </div>
    </div>
  );
}

function Banner({ onViewJobs }) {
  return (
    <div className="banner">
      <div className="banner-pulse" />
      <div className="banner-text">
        <span className="banner-tag">New</span>
        Fresh job links added every day — updated {lastUpdated}
      </div>
      <button className="banner-btn" onClick={onViewJobs}>
        View jobs <ArrowIcon />
      </button>
    </div>
  );
}

export default function Page() {
  const [filter, setFilter] = useState("all");
  const [upiItem, setUpiItem] = useState(null);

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

        <Banner onViewJobs={() => setFilter("dailyjobs")} />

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
          <button
            className={`tab ${filter === "dailyjobs" ? "active" : ""}`}
            onClick={() => setFilter("dailyjobs")}
          >
            Daily Job Links
          </button>
        </nav>

        {(filter === "all" || filter === "jobs") && (
          <Section id="jobs" title="Jobs & Resume Kit" items={jobs} onRequestUpi={setUpiItem} />
        )}
        {(filter === "all" || filter === "course") && (
          <Section id="course" title="Frontend Course Notes" items={course} onRequestUpi={setUpiItem} />
        )}

        {filter === "dailyjobs" && (
          <section className="group">
            <div className="group-head">
              <h2>Daily Job Links</h2>
              <span className="group-count">Updated {lastUpdated}</span>
            </div>
            <div className="job-grid">
              {jobLinks.length === 0 ? (
                <div className="empty-note">No job links added yet — edit data/jobs.js.</div>
              ) : (
                jobLinks.map((job, i) => (
                  <JobLinkCard key={job.title + job.company} job={job} index={i} />
                ))
              )}
            </div>
          </section>
        )}

        <section className="testimonials">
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

      <UpiModal item={upiItem} onClose={() => setUpiItem(null)} />
    </>
  );
}