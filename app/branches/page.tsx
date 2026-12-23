import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { branches } from "@/lib/data";

export default function BranchesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero"><div className="container"><p className="eyebrow">Branch network</p><h1>Find a branch</h1></div></section>
        <section className="section"><div className="container branch-list" style={{borderTop:"1px solid var(--line)"}}>
          {branches.map(branch => <div className="branch-row" key={branch.city} style={{color:"var(--ink)"}}><div><strong>{branch.city}</strong>{branch.status === "Open" && <p className="text-muted">Mangaluru, Karnataka</p>}</div><span className={`status-pill ${branch.status.toLowerCase()}`}>{branch.status}</span></div>)}
        </div></section>
      </main>
      <Footer />
    </>
  );
}
