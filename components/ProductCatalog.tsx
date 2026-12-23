"use client";

import Image from "next/image";
import Link from "next/link";
import { Delete, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import type { Product } from "@/lib/data";

const categories = [
  "General medicines",
  "Vitamins",
  "First aid",
  "Baby care",
  "Medical equipment",
];
const availabilityOptions = ["In stock", "Low stock"] as const;

export default function ProductCatalog({
  products,
  initialQuery,
}: {
  products: Product[];
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [prescriptionOnly, setPrescriptionOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    const search = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesQuery =
        !search ||
        `${product.name} ${product.category} ${product.pack}`.toLowerCase().includes(search);
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesAvailability =
        selectedAvailability.length === 0 || selectedAvailability.includes(product.stock);
      return (
        matchesQuery &&
        matchesCategory &&
        matchesAvailability &&
        (!prescriptionOnly || product.prescription)
      );
    });
  }, [products, query, selectedCategories, selectedAvailability, prescriptionOnly]);

  function toggleValue(value: string, current: string[], update: (next: string[]) => void) {
    update(current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="catalog-layout">
      <aside className="filters" aria-label="Product filters">
        <div className="filter-heading"><SlidersHorizontal size={17} /><strong>Refine your search</strong></div>
        <fieldset className="filter-group">
          <legend>Category</legend>
          <label className="filter-option">
            <input
              type="checkbox"
              checked={selectedCategories.length === 0}
              onChange={() => setSelectedCategories([])}
            />
            All categories
          </label>
          {categories.map((category) => (
            <label className="filter-option" key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => toggleValue(category, selectedCategories, setSelectedCategories)}
              />
              {category}
            </label>
          ))}
        </fieldset>
        <fieldset className="filter-group">
          <legend>Availability</legend>
          {availabilityOptions.map((availability) => (
            <label className="filter-option" key={availability}>
              <input
                type="checkbox"
                checked={selectedAvailability.includes(availability)}
                onChange={() => toggleValue(availability, selectedAvailability, setSelectedAvailability)}
              />
              {availability}
            </label>
          ))}
        </fieldset>
        <fieldset className="filter-group">
          <legend>Prescription</legend>
          <label className="filter-option">
            <input
              type="checkbox"
              checked={prescriptionOnly}
              onChange={(event) => setPrescriptionOnly(event.target.checked)}
            />
            Prescription needed
          </label>
        </fieldset>
      </aside>

      <div className="catalog-results">
        <form className="search-box catalog-search" onSubmit={handleSearch} role="search">
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search catalogue"
            placeholder="Search medicines, vitamins..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button className="clear-search" type="button" onClick={() => setQuery("")}>
              Clear
            </button>
          )}
          {query && (
            <button
              className="backspace-search"
              type="button"
              aria-label="Delete last character"
              title="Delete last character"
              onClick={() => setQuery((currentQuery) => currentQuery.slice(0, -1))}
            >
              <Delete size={18} aria-hidden="true" />
            </button>
          )}
          <button className="button primary" type="submit">Search</button>
        </form>
        <div className="results-heading" aria-live="polite">
          <span>{filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"} found</span>
          {(selectedCategories.length > 0 || selectedAvailability.length > 0 || prescriptionOnly) && (
            <button
              className="clear-filters"
              type="button"
              onClick={() => {
                setSelectedCategories([]);
                setSelectedAvailability([]);
                setPrescriptionOnly(false);
              }}
            >
              Clear filters
            </button>
          )}
        </div>
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <Image src={product.image} alt={product.imageAlt} fill loading={index === 0 ? "eager" : "lazy"} sizes="(max-width:520px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                  <span className="product-category">{product.category}</span>
                </div>
                <div className="product-body">
                  <h3>{product.name}</h3>
                  <div className="product-meta"><span>{product.pack}</span></div>
                  <div className="product-footer">
                    <span className="price">₹{product.price}</span>
                    <span className={product.stock === "Low stock" ? "stock low" : "stock"}>{product.stock}</span>
                  </div>
                  {product.prescription && <span className="rx-label">Prescription required</span>}
                  <Link
                    className="button secondary product-action"
                    href={product.prescription ? "/upload-prescription" : "/cart"}
                  >
                    {product.prescription ? "Upload prescription" : "Add to cart"}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <span className="empty-icon"><Search size={22} /></span>
            <h2>No matching items</h2>
            <p>Try a different search or clear your filters to see all medicines.</p>
            <button
              className="button secondary"
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategories([]);
                setSelectedAvailability([]);
                setPrescriptionOnly(false);
              }}
            >
              Show all medicines
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
