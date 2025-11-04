import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: number | string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  onAddToCart?: (id: number | string) => void;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
  onAddToCart,
}: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-product-${id}`}>
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          data-testid={`img-product-${id}`}
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {description}
        </p>
        <p className="text-lg font-bold" data-testid={`text-product-price-${id}`}>
          ${price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full gap-2"
          onClick={() => onAddToCart?.(id)}
          data-testid={`button-add-to-cart-${id}`}
        >
          <ShoppingCart className="w-4 h-4" />
          Agregar al Carrito
        </Button>
      </CardFooter>
    </Card>
  );
}
