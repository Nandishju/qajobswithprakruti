import Link from "next/link";
import { siteConfig } from "../../data/config";

export const metadata = {
  title: `Refund Policy — ${siteConfig.siteName}`,
};

export default function RefundPolicy() {
  return (
    <div className="wrap legal-page">
      <Link href="/" className="legal-back">← Back to home</Link>
      <h1>Refund &amp; Cancellation Policy</h1>
      <p className="legal-updated">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

      <p>
        All products sold on {siteConfig.siteName} are digital downloadable PDF files. Because these
        files are delivered instantly and cannot be "returned" once accessed, please read this policy
        carefully before purchasing.
      </p>

      <h2>No refunds after download</h2>
      <p>
        Once a paid PDF has been successfully downloaded, the sale is final and non-refundable. This
        is standard practice for digital goods, since the product cannot be un-downloaded or returned.
      </p>

      <h2>Exceptions</h2>
      <p>We will offer a replacement or refund only in these specific cases:</p>
      <ul>
        <li>The file is corrupted, unreadable, or fails to download due to a technical issue on our end</li>
        <li>You were charged but did not receive access to the file at all</li>
        <li>A duplicate payment was made in error for the same item</li>
      </ul>
      <p>
        In these cases, contact us within 48 hours of purchase at{" "}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> with your UPI
        transaction ID, and we'll resolve it — either by resending the correct file or issuing a
        refund via UPI.
      </p>

      <h2>Payment failures</h2>
      <p>
        If money was deducted from your account but you did not receive the PDF by email,
        please do not attempt the payment again immediately. Contact us with your UPI
        transaction ID, and we'll verify it in our UPI app and resolve it — either by
        resending your file or refunding you if the payment didn't actually reach us.
      </p>

      <h2>Refund timeline</h2>
      <p>
        Approved refunds are processed within 5-7 business days and sent back to you via UPI.
      </p>
    </div>
  );
}
