import Link from "next/link";
import { siteConfig } from "../../data/config";

export const metadata = {
  title: `Privacy Policy — ${siteConfig.siteName}`,
};

export default function PrivacyPolicy() {
  return (
    <div className="wrap legal-page">
      <Link href="/" className="legal-back">← Back to home</Link>
      <h1>Privacy Policy</h1>
      <p className="legal-updated">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

      <p>
        This Privacy Policy explains how {siteConfig.siteName} ("we", "us", "our") collects,
        uses, and protects information when you visit this website or purchase a digital product from us.
      </p>

      <h2>Information we collect</h2>
      <p>
        When you download a free resource or purchase a paid PDF, we may collect basic information
        necessary to complete that transaction — such as your name, email address, phone number, and
        the UPI transaction ID from your payment. We do not process or store your card, UPI PIN, or
        bank credentials at any point — payment happens directly between your UPI app and our bank
        account, entirely outside this website.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To deliver the PDF or resource you've purchased or requested, by email</li>
        <li>To respond to questions or support requests you send us</li>
        <li>To send you updates about new resources, if you've opted in via Instagram or WhatsApp</li>
      </ul>

      <h2>Payment processing</h2>
      <p>
        Paid purchases are made directly via UPI to our account — no payment gateway is involved.
        The transaction ID you submit is used only to verify your payment before we email you the
        resource.
      </p>

      <h2>Data sharing</h2>
      <p>
        We do not sell, rent, or trade your personal information to third parties. Information is
        only shared with service providers strictly as needed to complete your transaction — for
        example, our email delivery provider, used solely to send you the resource you purchased.
      </p>

      <h2>Contact us</h2>
      <p>
        If you have any questions about this Privacy Policy, reach out at{" "}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>
    </div>
  );
}
