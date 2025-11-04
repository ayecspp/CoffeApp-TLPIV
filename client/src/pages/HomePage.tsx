import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Cart from "@/components/Cart";
import AuthModal from "@/components/AuthModal";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";
import espressoImage from "@assets/generated_images/Espresso_product_photo_1beade8b.png";
import icedLatteImage from "@assets/generated_images/Iced_latte_product_photo_daa35900.png";
import croissantImage from "@assets/generated_images/Croissant_product_photo_c6aa9e51.png";

const productImages: Record<string, string> = {
  Cappuccino: cappuccinoImage,
  Espresso: espressoImage,
  "Latte Helado": icedLatteImage,
  Croissant: croissantImage,
};

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const { user, login, register } = useAuth();
  const { toast } = useToast();

  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
  });

  const featuredProducts = products.slice(0, 4);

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
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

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

  const handleLogin = async (username: string, password: string) => {
    try {
      await login(username, password);
      setIsAuthOpen(false);
      toast({
        title: "¡Bienvenido!",
        description: "Has iniciado sesión exitosamente",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleRegister = async (username: string, password: string) => {
    try {
      await register(username, password);
      setIsAuthOpen(false);
      toast({
        title: "¡Cuenta creada!",
        description: "Tu cuenta ha sido creada exitosamente",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onLoginClick={() => setIsAuthOpen(true)}
        isAuthenticated={!!user}
        userRole={user?.role}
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
          {featuredProducts.map((product: any) => (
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
        items={cartItems.map(item => ({
          ...item,
          image: productImages[item.name] || cappuccinoImage,
          price: parseFloat(item.price),
        }))}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  );
}
