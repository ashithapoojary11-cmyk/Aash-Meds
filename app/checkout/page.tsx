import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero"><div className="container"><p className="eyebrow">Checkout</p><h1>Choose fulfilment</h1></div></section>
        <section className="section"><div className="container two-column">
          <div className="form-panel">
            <fieldset className="filter-group"><legend>Order type</legend><label><input type="radio" name="fulfilment" defaultChecked /> Pickup at Mangaluru</label><label><input type="radio" name="fulfilment" /> Delivery</label></fieldset>
            <fieldset className="filter-group"><legend>Payment</legend><label><input type="radio" name="payment" defaultChecked /> UPI</label><label><input type="radio" name="payment" /> Cash</label></fieldset>
            <div className="field" style={{marginTop:24}}><label htmlFor="phone">Mobile number</label><input id="phone" type="tel" placeholder="[PLACEHOLDER]" /></div>
            <Link className="button primary" href="/track/RM-1001">Place order</Link>
          </div>
          <aside className="summary"><h3>Order total</h3><div className="summary-row"><span>Subtotal</span><strong>₹183</strong></div><div className="summary-row"><span>Payment</span><span>Selected at checkout</span></div></aside>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
