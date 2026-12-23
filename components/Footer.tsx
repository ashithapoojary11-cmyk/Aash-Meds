import Link from "next/link";
import BrandEmblem from "@/components/BrandEmblem";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Link className="brand footer-brand" href="/" aria-label="Aash Meds home">
            <BrandEmblem />
          </Link>
          <p>Thoughtful care, a little closer to home.</p>
          <span className="footer-location">Mangaluru, Karnataka</span>
        </div>
        <div className="footer-column">
          <span className="footer-label">Explore</span>
          <div className="footer-links">
            <Link href="/medicines">Medicines</Link>
            <Link href="/branches">Our branches</Link>
            <Link href="/upload-prescription">Upload prescription</Link>
          </div>
        </div>
        <div className="footer-column">
          <span className="footer-label">About Aash</span>
          <div className="footer-links">
            <Link href="/about">Our story</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/console">Staff console</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>Demonstration site. No real orders.</span>
        <Link href="/privacy">Your care and privacy matter <span aria-hidden="true">↗</span></Link>
      </div>
    </footer>
  );
}
