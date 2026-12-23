import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandEmblem from "@/components/BrandEmblem";

const modules = ["Dashboard","Suppliers","Purchases","Receiving","Storage","Inventory","Billing","Delivery","Transfers","Reports"];

export default function ConsolePage() {
  return (
    <>
      <Header />
      <div className="console-shell">
        <aside className="console-sidebar"><h2 className="console-brand"><BrandEmblem /></h2>{modules.map(module => <Link href={module === "Dashboard" ? "/console" : `/console/${module.toLowerCase()}`} key={module}>{module}</Link>)}</aside>
        <main className="console-main">
          <div className="console-title"><div><p className="eyebrow">Mangaluru branch</p><h1 style={{fontSize:32}}>Dashboard</h1></div><button className="button primary">Create sale</button></div>
          <div className="metric-grid">
            <div className="metric"><strong>₹[PLACEHOLDER]</strong><span>Today&apos;s sales</span></div>
            <div className="metric"><strong>12</strong><span>Low stock items</span></div>
            <div className="metric"><strong>8</strong><span>Expiring in 90 days</span></div>
            <div className="metric"><strong>5</strong><span>Pending orders</span></div>
          </div>
          <div className="table-scroll" role="region" aria-label="Recent orders" tabIndex={0}>
            <table className="data-table"><thead><tr><th>Order</th><th>Status</th><th>Fulfilment</th><th>Total</th></tr></thead><tbody><tr><td>RM-1001</td><td>Ready</td><td>Pickup</td><td>₹183</td></tr><tr><td>RM-1002</td><td>Prescription review</td><td>Delivery</td><td>[PLACEHOLDER]</td></tr><tr><td>RM-1003</td><td>Packed</td><td>Pickup</td><td>[PLACEHOLDER]</td></tr></tbody></table>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
