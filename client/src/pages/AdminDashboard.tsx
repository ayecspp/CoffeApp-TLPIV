import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import StatsCard from "@/components/StatsCard";
import OrdersTable from "@/components/OrdersTable";
import { DollarSign, ShoppingBag, Package, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([
    {
      id: 1,
      orderNumber: "1001",
      customer: "Juan Pérez",
      items: 3,
      total: 12.0,
      status: "preparing" as const,
      date: "4 Nov 2025, 10:30",
    },
    {
      id: 2,
      orderNumber: "1002",
      customer: "María García",
      items: 2,
      total: 8.5,
      status: "pending" as const,
      date: "4 Nov 2025, 10:45",
    },
    {
      id: 3,
      orderNumber: "1003",
      customer: "Carlos López",
      items: 5,
      total: 22.0,
      status: "ready" as const,
      date: "4 Nov 2025, 11:00",
    },
  ]);

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const handleStatusChange = (id: number, status: string) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: status as any } : order
      )
    );
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar onLogout={() => console.log("Logout")} />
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
                value={24}
                icon={ShoppingBag}
                description="+12% desde ayer"
              />
              <StatsCard
                title="Ingresos Hoy"
                value="$1,234"
                icon={DollarSign}
                description="+20% desde ayer"
              />
              <StatsCard
                title="Productos"
                value={42}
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
                orders={orders}
                onStatusChange={handleStatusChange}
                onViewDetails={(id) => console.log("View details:", id)}
              />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
