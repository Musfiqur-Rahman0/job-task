import React from "react";

async function getProduct(id) {
  const res = await fetch(`http://localhost:3000/api/products`);
  const products = await res.json();
  return products.find((p) => p.id === id);
}
const ProductDetails = async ({ params }) => {
  const product = await getProduct(params.id);
  return (
    <section className="container py-12">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="mt-4 text-muted-foreground">{product.description}</p>
      <p className="mt-6 text-lg font-semibold">${product.price}</p>
    </section>
  );
};

export default ProductDetails;
