import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import OrdersTable from "@/components/OrdersTable";

export default function AdminOrdersPage() {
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
    {
      id: 4,
      orderNumber: "1004",
      customer: "Ana Martínez",
      items: 1,
      total: 4.5,
      status: "pending" as const,
      date: "4 Nov 2025, 11:15",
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
            <h1 className="font-serif text-2xl font-bold">Gestión de Órdenes</h1>
            <div className="w-10" />
          </header>
          <main className="flex-1 overflow-auto p-8">
            <OrdersTable
              orders={orders}
              onStatusChange={handleStatusChange}
              onViewDetails={(id) => console.log("View details:", id)}
            />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
