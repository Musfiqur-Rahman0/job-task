import { NextResponse } from "next/server";

const products = [
  {
    id: "1",
    name: "Laptop",
    description: "High performance laptop",
    price: 1200,
  },
  { id: "2", name: "Smartphone", description: "Latest smartphone", price: 800 },
  {
    id: "3",
    name: "Headphones",
    description: "Noise-cancelling headphones",
    price: 200,
  },
  {
    id: "4",
    name: "Smartwatch",
    description: "Track fitness and notifications",
    price: 250,
  },
];

export async function GET() {
  return NextResponse.json(products);
}
