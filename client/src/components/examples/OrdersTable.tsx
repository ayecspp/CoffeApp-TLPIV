import { useState } from "react";
import OrdersTable from "../OrdersTable";
import { ThemeProvider } from "../ThemeProvider";

export default function OrdersTableExample() {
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

  const handleStatusChange = (id: number, status: string) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: status as any } : order
      )
    );
  };

  return (
    <ThemeProvider>
      <div className="p-8">
        <OrdersTable
          orders={orders}
          onStatusChange={handleStatusChange}
          onViewDetails={(id) => console.log("View details:", id)}
        />
      </div>
    </ThemeProvider>
  );
}
