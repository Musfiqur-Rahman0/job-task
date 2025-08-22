"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ui/ThemeToggler";

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          ProductApp
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/products">Products</Link>
          <Link href="/login">
            <Button size="sm">Login</Button>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
