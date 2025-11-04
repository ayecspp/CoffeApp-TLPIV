import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";
import AuthModal from "@/components/AuthModal";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";
import espressoImage from "@assets/generated_images/Espresso_product_photo_1beade8b.png";
import icedLatteImage from "@assets/generated_images/Iced_latte_product_photo_daa35900.png";
import croissantImage from "@assets/generated_images/Croissant_product_photo_c6aa9e51.png";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  const featuredProducts = [
    {
      id: 1,
      name: "Cappuccino",
      description: "Espresso con espuma de leche cremosa y arte latte",
      price: 4.5,
      image: cappuccinoImage,
      category: "Café",
    },
    {
      id: 2,
      name: "Espresso",
      description: "Café expreso intenso de origen único",
      price: 3.0,
      image: espressoImage,
      category: "Café",
    },
    {
      id: 3,
      name: "Latte Helado",
      description: "Café con leche servido sobre hielo",
      price: 5.0,
      image: icedLatteImage,
      category: "Café",
    },
    {
      id: 4,
      name: "Croissant",
      description: "Croissant de mantequilla recién horneado",
      price: 3.0,
      image: croissantImage,
      category: "Pastelería",
    },
  ];

  const handleAddToCart = (productId: number) => {
    const product = featuredProducts.find((p) => p.id === productId);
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
        onLoginClick={() => setIsAuthOpen(true)}
        isAuthenticated={isAuthenticated}
      />
      
      <Hero onExploreMenu={() => setLocation("/menu")} />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-bold mb-4">
            Productos Destacados
          </h2>
          <p className="text-muted-foreground text-lg">
            Lo mejor de nuestra selección artesanal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => setLocation("/menu")}
            data-testid="button-view-full-menu"
          >
            Ver Menú Completo
          </Button>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-4">
                Nuestra Historia
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Desde 2010, Café Artesano ha sido el hogar del mejor café de
                especialidad en la ciudad. Tostamos nuestros granos
                cuidadosamente seleccionados cada semana para garantizar la
                máxima frescura.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Nuestra pastelería se hornea cada mañana usando recetas
                tradicionales y ingredientes locales de la más alta calidad.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg">
              <h3 className="font-serif text-2xl font-semibold mb-6">
                Horarios
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Lunes - Viernes</span>
                  <span className="font-medium">7:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado</span>
                  <span className="font-medium">8:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo</span>
                  <span className="font-medium">8:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(username, password) => {
          console.log("Login:", username, password);
          setIsAuthenticated(true);
          setIsAuthOpen(false);
        }}
        onRegister={(username, password) => {
          console.log("Register:", username, password);
          setIsAuthenticated(true);
          setIsAuthOpen(false);
        }}
      />
    </div>
  );
}
