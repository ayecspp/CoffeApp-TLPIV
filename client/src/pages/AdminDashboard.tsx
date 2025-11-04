import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import StatsCard from "@/components/StatsCard";
import OrdersTable from "@/components/OrdersTable";
import { DollarSign, ShoppingBag, Package, TrendingUp } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    if (!user || user.role !== "admin") {
      setLocation("/");
    }
  }, [user, setLocation]);

  const { data: orders = [] } = useQuery({
    queryKey: ["/api/orders/all"],
    enabled: user?.role === "admin",
  });

  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
    enabled: user?.role === "admin",
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/orders/${id}/status`, {
        status,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders/all"] });
      toast({
        title: "Estado actualizado",
        description: "El estado de la orden ha sido actualizado",
      });
    },
  });

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const handleStatusChange = (id: string, status: string) => {
    updateStatusMutation.mutate({ id, status });
  };

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  if (!user || user.role !== "admin") return null;

  const todayOrders = orders.length;
  const totalRevenue = orders.reduce(
    (sum: number, order: any) => sum + parseFloat(order.total),
    0
  );

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar onLogout={handleLogout} />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="font-serif text-2xl font-bold">Dashboard</h1>
            <div className="w-10" />
          </header>
          <main className="flex-1 overflow-auto p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Órdenes Hoy"
                value={todayOrders}
                icon={ShoppingBag}
                description={`${todayOrders} órdenes`}
              />
              <StatsCard
                title="Ingresos"
                value={`$${totalRevenue.toFixed(2)}`}
                icon={DollarSign}
                description="Total en órdenes"
              />
              <StatsCard
                title="Productos"
                value={products.length}
                icon={Package}
                description="En inventario"
              />
              <StatsCard
                title="Crecimiento"
                value="+15%"
                icon={TrendingUp}
                description="vs. mes pasado"
              />
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Órdenes Recientes</h2>
              <OrdersTable
                orders={orders.map((order: any) => ({
                  id: order.id,
                  orderNumber: order.id.slice(0, 8),
                  customer: order.userId.slice(0, 8),
                  items: order.items?.length || 0,
                  total: parseFloat(order.total),
                  status: order.status,
                  date: new Date(order.createdAt).toLocaleString("es-ES", {
                    dateStyle: "short",
                    timeStyle: "short",
                  }),
                }))}
                onStatusChange={(id, status) => handleStatusChange(id, status)}
                onViewDetails={(id) => console.log("View details:", id)}
              />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
