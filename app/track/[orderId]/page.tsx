import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RouteLine from "@/components/RouteLine";

export default async function TrackPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const statuses = ["Placed", "Checked", "Approved", "Packed", "Ready"];
  return (
    <>
      <Header />
      <main>
        <section className="page-hero"><div className="container"><p className="eyebrow">Order tracking</p><h1>{orderId}</h1></div></section>
        <section className="section"><div className="container">
          <div className="track-card"><p className="eyebrow">Current status</p><h2>Ready for pickup</h2><p className="text-muted">Your order is at the Mangaluru counter.</p><RouteLine compact />
            <div className="track-status">{statuses.map((status, i) => <div className={`step ${i <= 4 ? "done" : ""}`} key={status}><span className="route-dot" /><h3 style={{fontSize:16}}>{status}</h3></div>)}</div>
          </div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
