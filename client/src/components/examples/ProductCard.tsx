import ProductCard from "../ProductCard";
import { ThemeProvider } from "../ThemeProvider";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";

export default function ProductCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8 max-w-sm">
        <ProductCard
          id={1}
          name="Cappuccino"
          description="Espresso con espuma de leche cremosa y arte latte"
          price={4.5}
          image={cappuccinoImage}
          category="Café"
          onAddToCart={(id) => console.log("Added to cart:", id)}
        />
      </div>
    </ThemeProvider>
  );
}
