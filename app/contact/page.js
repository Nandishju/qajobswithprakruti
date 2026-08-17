import Link from "next/link";
import { siteConfig } from "../../data/config";

export const metadata = {
  title: `Contact Us — ${siteConfig.siteName}`,
};

export default function Contact() {
  return (
    <div className="wrap legal-page">
      <Link href="/" className="legal-back">← Back to home</Link>
      <h1>Contact Us</h1>
      <p>
        Have a question about a purchase, a download that didn't work, or anything else? Reach out
        through any of these — usually fastest via Instagram or WhatsApp.
      </p>

      <div className="contact-cards">
        <a className="contact-card" href={`mailto:${siteConfig.contactEmail}`}>
          <div className="contact-card-label">Email</div>
          <div className="contact-card-value">{siteConfig.contactEmail}</div>
        </a>
        <a
          className="contact-card"
          href="https://www.instagram.com/qajobs_with_prakruti"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="contact-card-label">Instagram</div>
          <div className="contact-card-value">@{siteConfig.instagramHandle}</div>
        </a>
        <a
          className="contact-card"
          href={`https://wa.me/${siteConfig.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="contact-card-label">WhatsApp</div>
          <div className="contact-card-value">Message us</div>
        </a>
      </div>

      <h2>Business details</h2>
      <p>
        {siteConfig.siteName} is operated as an individual business based in Bengaluru, India.
        For payment or transaction-specific queries, please include your UPI transaction ID
        when you contact us — it helps us resolve things faster.
      </p>
    </div>
  );
}
