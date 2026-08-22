"use client";

import Link from "next/link";
import Logo from "./Logo";
import { siteConfig } from "../../data/config";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/playwright-course", label: "Playwright" },
  { href: "/api-testing-course", label: "API Testing" },
  { href: "/manual-qa-project", label: "Manual QA" },
  { href: "/contact", label: "Contact Us" },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.38a9.94 9.94 0 0 0 4.79 1.22h.01c5.52 0 10-4.48 10-10s-4.48-9.84-10.01-9.84zm0 18.15h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3.11.82.83-3.03-.2-.31a8.15 8.15 0 0 1-1.26-4.35c0-4.5 3.66-8.16 8.17-8.16 4.5 0 8.16 3.67 8.16 8.17s-3.67 8.18-8.16 8.18zm4.48-6.12c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.51.11-.11.25-.28.37-.42.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.53.12.16 1.73 2.64 4.2 3.7.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export default function SiteHeader({ activePath = "", whatsappLink, ctaLabel = "DM to Enroll" }) {
  return (
    <div className="site-header">
      <Link href="/" className="site-header-brand">
        <Logo size={32} />
        <span className="site-header-brand-text">
          <span className="site-header-name">{siteConfig.siteName}</span>
          <span className="site-header-sub">{siteConfig.brandSub}</span>
        </span>
      </Link>

      <nav className="site-header-nav">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`site-header-link${activePath === item.href ? " site-header-link-active" : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {whatsappLink && (
        <a href={whatsappLink} className="site-header-cta" target="_blank" rel="noreferrer">
          <WhatsAppIcon /> {ctaLabel}
        </a>
      )}
    </div>
  );
}
