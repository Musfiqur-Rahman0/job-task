// app/page.tsx

import Hero from "@/components/hero/Hero";
import ProductCard from "@/components/products/ProductsCard";

const mockProducts = [
  {
    id: 1,
    name: "Laptop",
    description: "High performance laptop",
    price: 1200,
  },
  { id: 2, name: "Phone", description: "Latest smartphone", price: 800 },
  { id: 3, name: "Headphones", description: "Noise cancelling", price: 200 },
];

export default function LandingPage() {
  return (
    <>
      <Hero />
      <section className="container py-12">
        <h2 className="text-2xl font-bold mb-6">Product Highlights</h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {mockProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
