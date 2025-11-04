import { useState } from "react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";
import espressoImage from "@assets/generated_images/Espresso_product_photo_1beade8b.png";
import icedLatteImage from "@assets/generated_images/Iced_latte_product_photo_daa35900.png";
import croissantImage from "@assets/generated_images/Croissant_product_photo_c6aa9e51.png";
import muffinImage from "@assets/generated_images/Chocolate_muffin_photo_f2b3065b.png";
import sandwichImage from "@assets/generated_images/Sandwich_product_photo_12403c7f.png";

const productImages: Record<string, string> = {
  Cappuccino: cappuccinoImage,
  Espresso: espressoImage,
  "Latte Helado": icedLatteImage,
  Americano: cappuccinoImage,
  Croissant: croissantImage,
  "Muffin de Chocolate": muffinImage,
  "Tarta de Manzana": croissantImage,
  "Sándwich Gourmet": sandwichImage,
  "Club Sandwich": sandwichImage,
};

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
  });

  const categories = [
    { id: "all", label: "Todos" },
    { id: "coffee", label: "Café" },
    { id: "pastries", label: "Pastelería" },
    { id: "sandwiches", label: "Sándwiches" },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p: any) => p.category === selectedCategory);

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest("POST", "/api/orders", orderData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      setCartItems([]);
      setIsCartOpen(false);
      toast({
        title: "¡Orden creada!",
        description: "Tu orden ha sido enviada exitosamente",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (productId: string) => {
    const product = products.find((p: any) => p.id === productId);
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

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(cartItems.filter((item) => item.id !== id));
    } else {
      setCartItems(
        cartItems.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const handleCheckout = () => {
    const total = cartItems.reduce(
      (sum, item) => sum + parseFloat(item.price) * item.quantity,
      0
    );

    const orderItems = cartItems.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
      price: parseFloat(item.price),
    }));

    createOrderMutation.mutate({ items: orderItems, total });
  };

  return (
    <div className="min-h-screen">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        isAuthenticated={!!user}
        userRole={user?.role}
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
          {filteredProducts.map((product: any) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={parseFloat(product.price)}
              image={productImages[product.name] || cappuccinoImage}
              category={product.category}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems.map(item => ({
          ...item,
          image: productImages[item.name] || cappuccinoImage,
          price: parseFloat(item.price),
        }))}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
