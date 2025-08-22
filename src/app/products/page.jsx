import ProductCard from "@/components/products/ProductsCard";
import axios from "axios";
import React from "react";

async function getProduct() {
  const res = await axios.get(`http://localhost:3000/api/products`);
  const products = res.data;
  return products;
}

getProduct();

const Products = async () => {
  const products = await getProduct();
  return (
    <section className="container py-12">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
};

export default Products;
