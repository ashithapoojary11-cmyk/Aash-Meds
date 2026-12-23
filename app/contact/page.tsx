import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main><section className="page-hero"><div className="container"><p className="eyebrow">Contact</p><h1>Talk to the branch</h1></div></section><section className="section"><div className="container two-column"><div className="form-panel"><div className="field"><label htmlFor="name">Name</label><input id="name" /></div><div className="field"><label htmlFor="message">Message</label><textarea id="message" rows={5} /></div><button className="button primary">Send message</button></div><aside className="info-panel"><p><strong>Mangaluru</strong><br />[PLACEHOLDER]</p><p><strong>Phone</strong><br />[PLACEHOLDER]</p><p><strong>Email</strong><br />[PLACEHOLDER]</p></aside></div></section></main>
      <Footer />
    </>
  );
}
