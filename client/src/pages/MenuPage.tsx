import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";
import { Badge } from "@/components/ui/badge";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";
import espressoImage from "@assets/generated_images/Espresso_product_photo_1beade8b.png";
import icedLatteImage from "@assets/generated_images/Iced_latte_product_photo_daa35900.png";
import croissantImage from "@assets/generated_images/Croissant_product_photo_c6aa9e51.png";
import muffinImage from "@assets/generated_images/Chocolate_muffin_photo_f2b3065b.png";
import sandwichImage from "@assets/generated_images/Sandwich_product_photo_12403c7f.png";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  const categories = [
    { id: "all", label: "Todos" },
    { id: "coffee", label: "Café" },
    { id: "pastries", label: "Pastelería" },
    { id: "sandwiches", label: "Sándwiches" },
  ];

  const allProducts = [
    {
      id: 1,
      name: "Cappuccino",
      description: "Espresso con espuma de leche cremosa y arte latte",
      price: 4.5,
      image: cappuccinoImage,
      category: "coffee",
    },
    {
      id: 2,
      name: "Espresso",
      description: "Café expreso intenso de origen único",
      price: 3.0,
      image: espressoImage,
      category: "coffee",
    },
    {
      id: 3,
      name: "Latte Helado",
      description: "Café con leche servido sobre hielo",
      price: 5.0,
      image: icedLatteImage,
      category: "coffee",
    },
    {
      id: 4,
      name: "Croissant",
      description: "Croissant de mantequilla recién horneado",
      price: 3.0,
      image: croissantImage,
      category: "pastries",
    },
    {
      id: 5,
      name: "Muffin de Chocolate",
      description: "Muffin húmedo con chispas de chocolate",
      price: 3.5,
      image: muffinImage,
      category: "pastries",
    },
    {
      id: 6,
      name: "Sándwich Gourmet",
      description: "Pan artesanal con vegetales frescos y queso",
      price: 7.5,
      image: sandwichImage,
      category: "sandwiches",
    },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (productId: number) => {
    const product = allProducts.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find((item) => item.id === productId);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(cartItems.filter((item) => item.id !== id));
    } else {
      setCartItems(
        cartItems.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        isAuthenticated={true}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-serif text-4xl font-bold mb-8">Nuestro Menú</h1>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Badge
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className="cursor-pointer px-4 py-2 text-sm whitespace-nowrap hover-elevate active-elevate-2"
              onClick={() => setSelectedCategory(category.id)}
              data-testid={`filter-${category.id}`}
            >
              {category.label}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={() => {
          console.log("Checkout", cartItems);
          alert("¡Orden creada exitosamente!");
          setCartItems([]);
          setIsCartOpen(false);
        }}
      />
    </div>
  );
}
