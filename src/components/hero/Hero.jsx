// components/Hero.tsx
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="container py-24 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to ProductApp 🚀</h1>
      <p className="text-muted-foreground mb-6">
        Discover products, explore details, and manage your collection securely.
      </p>
      <div className="flex justify-center gap-4">
        <Link href="/products">
          <Button>View Products</Button>
        </Link>
        <Link href="/login">
          <Button variant="outline">Login</Button>
        </Link>
      </div>
    </section>
  );
}
