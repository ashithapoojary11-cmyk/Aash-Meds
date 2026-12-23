import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Upload, ShieldCheck, PackageCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RouteLine from "@/components/RouteLine";

const categories = [
  ["General medicines", "Tablets, capsules and syrups"],
  ["Vitamins", "Daily health supplements"],
  ["First aid", "Dressings and antiseptics"],
  ["Baby care", "Care for infants and children"],
  ["Personal care", "Everyday wellness essentials"],
  ["Medical equipment", "Thermometers and monitoring"],
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-location"><span className="status-pulse" /> Mangaluru, Karnataka <span className="hero-separator">/</span> Your neighbourhood pharmacy</p>
              <h1>Your medicines, tracked from shelf to door.</h1>
              <p className="hero-sub">Find the medicine you need. Upload a prescription. We will help you with pickup or delivery.</p>
              <form className="search-box" action="/medicines" role="search">
                <Search size={20} />
                <input aria-label="Search medicines" name="q" placeholder="Search medicines…" />
                <button className="button primary" type="submit">Search <ArrowRight size={16} /></button>
              </form>
              <Link className="text-link" href="/upload-prescription"><Upload size={18} /> Upload prescription</Link>
              <div className="hero-assurance">
                <span><ShieldCheck size={16} /> Pharmacist reviewed</span>
                <span><PackageCheck size={16} /> Pickup or delivery</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Medicine journey">
              <Image src="/home-pharmacy.png" alt="Warm, modern pharmacy interior with medicine shelves and a service counter" fill priority sizes="(max-width: 800px) 100vw, 50vw" />
              <div className="hero-route"><RouteLine /></div>
            </div>
          </div>
        </section>

        <section className="section category-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Shop by need</p>
              <h2>What are you looking for?</h2>
            </div>
            <div className="category-list">
              {categories.map(([title, detail]) => (
                <Link className="category-row" href="/medicines" key={title}>
                  <span><strong>{title}</strong><small>{detail}</small></span>
                  <ArrowRight size={20} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section steps-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">How ordering works</p>
              <h2>Four clear steps</h2>
            </div>
            <div className="steps">
              {[
                ["1", "Upload", "Share a prescription or search for a general medicine.", Upload],
                ["2", "Pharmacist checks", "A pharmacist reviews prescription medicines.", ShieldCheck],
                ["3", "Pay", "Choose UPI or cash. Pickup or delivery is available.", PackageCheck],
                ["4", "Receive", "Collect from the branch or receive at your address.", PackageCheck],
              ].map(([num, title, detail, Icon]) => {
                const StepIcon = Icon as typeof Upload;
                return <div className="step" key={String(title)}><span className="step-number">{String(num)}</span><StepIcon size={22} /><h3>{String(title)}</h3><p>{String(detail)}</p></div>;
              })}
            </div>
          </div>
        </section>

        <section className="section branches-section">
          <div className="container branches-layout">
            <div>
              <p className="eyebrow">Branches</p>
              <h2>Where we are</h2>
              <p>Mangaluru is open. Our planned locations will be added as branches become available.</p>
              <Link className="button secondary" href="/branches">View branches</Link>
            </div>
            <div className="branch-list">
              <div className="branch-row"><strong>Mangaluru</strong><span className="status-pill open">Open</span></div>
              {["Udupi", "Manipal", "Bengaluru", "Mysuru"].map(city => <div className="branch-row" key={city}><strong>{city}</strong><span className="status-pill planned">Planned</span></div>)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
