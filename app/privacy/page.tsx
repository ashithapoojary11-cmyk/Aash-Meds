import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main><section className="page-hero"><div className="container"><p className="eyebrow">Privacy</p><h1>Prescription privacy</h1></div></section><section className="section"><div className="container" style={{maxWidth:800}}><p className="text-muted">Prescription documents are private. Access is limited to authorised roles, and use requires customer consent. You may request deletion of a prescription by contacting the branch.</p><p className="text-muted">Drug licence: [PLACEHOLDER]. Contact details: [PLACEHOLDER].</p></div></section></main>
      <Footer />
    </>
  );
}
