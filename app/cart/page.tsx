import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function CartPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero"><div className="container"><p className="eyebrow">Cart</p><h1>Your order</h1></div></section>
        <section className="section"><div className="container two-column">
          <div>
            <div className="cart-row"><div><strong>Paracetamol 500 mg</strong><p className="text-muted">10 tablets</p></div><span>Qty 1</span><strong>₹38</strong></div>
            <div className="cart-row"><div><strong>Vitamin C & Zinc</strong><p className="text-muted">15 tablets</p></div><span>Qty 1</span><strong>₹145</strong></div>
          </div>
          <aside className="summary">
            <h3>Order summary</h3>
            <div className="summary-row"><span>Subtotal</span><strong>₹183</strong></div>
            <div className="summary-row"><span>Delivery</span><span>Calculated at checkout</span></div>
            <hr style={{border:0,borderTop:"1px solid var(--line)"}} />
            <Link className="button primary" style={{width:"100%",marginTop:16}} href="/checkout">Continue to checkout</Link>
          </aside>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
