import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandEmblem from "@/components/BrandEmblem";

const modules = ["Dashboard","Suppliers","Purchases","Receiving","Storage","Inventory","Billing","Delivery","Transfers","Reports"];

export default async function ConsoleModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const title = modules.find(item => item.toLowerCase() === module) || module;
  const rows = title === "Suppliers"
    ? [["Supplier 1","Authorised","[PLACEHOLDER]","7 days"],["Supplier 2","Authorised","[PLACEHOLDER]","10 days"]]
    : title === "Inventory"
      ? [["Paracetamol 500 mg","BT-2401","30 Jun 2027","240","A-01"],["Cetirizine 10 mg","CT-1908","18 Apr 2027","46","A-04"]]
      : [["Sample record","Draft","[PLACEHOLDER]","[PLACEHOLDER]","[PLACEHOLDER]"]];
  return (
    <>
      <Header />
      <div className="console-shell">
        <aside className="console-sidebar"><h2 className="console-brand"><BrandEmblem /></h2>{modules.map(item => <Link href={item === "Dashboard" ? "/console" : `/console/${item.toLowerCase()}`} key={item}>{item}</Link>)}</aside>
        <main className="console-main">
          <div className="console-title"><div><p className="eyebrow">Mangaluru branch</p><h1 style={{fontSize:32}}>{title}</h1></div><button className="button primary">{title === "Suppliers" ? "Add supplier" : title === "Purchases" ? "Create purchase order" : title === "Receiving" ? "Receive stock" : title === "Billing" ? "New bill" : "Add record"}</button></div>
          <div className="table-scroll" role="region" aria-label={`${title} records`} tabIndex={0}>
            <table className="data-table"><thead><tr>{["Name / item","Status / batch","Expiry / licence","Quantity","Location"].map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((row,i) => <tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
