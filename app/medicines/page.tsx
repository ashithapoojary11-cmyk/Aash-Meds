import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCatalog from "@/components/ProductCatalog";
import { products } from "@/lib/data";

export default async function MedicinesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const search = (await searchParams).q;
  const initialQuery = Array.isArray(search) ? search[0] ?? "" : search ?? "";

  return (
    <>
      <Header />
      <main>
        <section className="page-hero"><div className="container"><p className="eyebrow">Catalogue</p><h1>Find medicines</h1><p className="text-muted">Demonstration catalogue. Prices and stock are sample data; prescription medicines need pharmacist approval.</p></div></section>
        <section className="section">
          <div className="container">
            <ProductCatalog products={products} initialQuery={initialQuery} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
