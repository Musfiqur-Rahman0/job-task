// components/ProductCard.tsx
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{product.description}</p>
        <p className="mt-2 font-semibold">${product.price}</p>
      </CardContent>
      <CardFooter>
        <Link href={`/products/${product.id}`}>
          <Button size="sm">Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
