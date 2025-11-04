import Navbar from "@/components/Navbar";
import OrderCard from "@/components/OrderCard";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function OrdersPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation("/");
    }
  }, [user, setLocation]);

  const { data: orders = [] } = useQuery({
    queryKey: ["/api/orders"],
    enabled: !!user,
  });

  if (!user) return null;

  return (
    <div className="min-h-screen">
      <Navbar isAuthenticated={!!user} userRole={user?.role} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-serif text-4xl font-bold mb-8">Mis Órdenes</h1>

        <div className="space-y-4">
          {orders.map((order: any) => (
            <OrderCard
              key={order.id}
              id={order.id}
              orderNumber={order.id.slice(0, 8)}
              date={new Date(order.createdAt).toLocaleString("es-ES")}
              status={order.status}
              items={order.items?.map((item: any) => ({
                id: item.id,
                name: item.productId,
                quantity: item.quantity,
                price: parseFloat(item.price),
              })) || []}
              total={parseFloat(order.total)}
            />
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No tienes órdenes todavía
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
