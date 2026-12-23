import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Upload } from "lucide-react";

export default function UploadPrescriptionPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero"><div className="container"><p className="eyebrow">Prescription</p><h1>Upload prescription</h1></div></section>
        <section className="section"><div className="container two-column">
          <div className="form-panel">
            <div className="upload-zone"><div><Upload size={28} /><h3>Choose an image or PDF</h3><p className="text-muted">Maximum file size: 5 MB</p><button className="button primary">Choose file</button></div></div>
            <div className="field"><label htmlFor="branch">Choose branch</label><select id="branch"><option>Mangaluru</option></select></div>
            <label className="field"><span>I consent to use this prescription to process my order.</span><input type="checkbox" style={{minHeight:20,width:20}} /></label>
            <button className="button primary">Upload prescription</button>
          </div>
          <aside className="info-panel"><p className="eyebrow">What happens next</p><h2>A pharmacist reviews it</h2><p className="text-muted">Prescription medicines cannot be paid for or dispatched until approved. You will be able to track the review and order status.</p></aside>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
