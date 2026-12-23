import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main><section className="page-hero"><div className="container"><p className="eyebrow">About us</p><h1>Aash Meds</h1></div></section><section className="section"><div className="container two-column"><div><h2>Medicines you can trace</h2><p className="text-muted">Aash Meds is a retail pharmacy in Mangaluru, Karnataka. We supply medicines and healthcare products while maintaining batch and expiry records from supplier to customer.</p></div><aside className="info-panel"><p><strong>Business type</strong><br />Retail pharmacy</p><p><strong>Drug licence</strong><br />[PLACEHOLDER]</p><p><strong>Security</strong><br />CCTV camera systems listed for shop safety.</p></aside></div></section></main>
      <Footer />
    </>
  );
}
