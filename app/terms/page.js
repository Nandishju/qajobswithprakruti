import Link from "next/link";
import { siteConfig } from "../../data/config";

export const metadata = {
  title: `Terms & Conditions — ${siteConfig.siteName}`,
};

export default function Terms() {
  return (
    <div className="wrap legal-page">
      <Link href="/" className="legal-back">← Back to home</Link>
      <h1>Terms &amp; Conditions</h1>
      <p className="legal-updated">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

      <p>
        By accessing or purchasing from {siteConfig.siteName}, you agree to the following terms.
        Please read them before making a purchase.
      </p>

      <h2>About these products</h2>
      <p>
        We offer digital downloadable PDF resources — including resume templates, job/internship
        listings, and educational course notes — aimed at students and job-seeking freshers.
        All products are for individual, personal use only.
      </p>

      <h2>License &amp; usage</h2>
      <p>
        When you purchase or download a PDF from this site, you receive a personal-use license only.
        You may not resell, redistribute, or publicly share the files you receive, in part or in full,
        without our written permission.
      </p>

      <h2>Payments</h2>
      <p>
        All paid purchases are made directly via UPI to our account — no third-party payment
        gateway is involved. Prices are listed in Indian Rupees (INR) and are inclusive of
        applicable taxes unless stated otherwise.
      </p>

      <h2>Refunds</h2>
      <p>
        Please see our <Link href="/refund-policy">Refund Policy</Link> for details on cancellations
        and refunds.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms from time to time. Continued use of this site after changes are
        posted means you accept the revised terms.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about these terms? Reach out at{" "}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>
    </div>
  );
}
