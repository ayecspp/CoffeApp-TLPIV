import Navbar from "@/components/Navbar";
import OrderCard from "@/components/OrderCard";

export default function OrdersPage() {
  const orders = [
    {
      id: 1,
      orderNumber: "1001",
      date: "4 Nov 2025, 10:30 AM",
      status: "preparing" as const,
      items: [
        { id: 1, name: "Cappuccino", quantity: 2, price: 4.5 },
        { id: 2, name: "Croissant", quantity: 1, price: 3.0 },
      ],
      total: 12.0,
    },
    {
      id: 2,
      orderNumber: "1000",
      date: "3 Nov 2025, 3:15 PM",
      status: "completed" as const,
      items: [
        { id: 3, name: "Espresso", quantity: 1, price: 3.0 },
        { id: 4, name: "Muffin de Chocolate", quantity: 1, price: 3.5 },
      ],
      total: 6.5,
    },
    {
      id: 3,
      orderNumber: "0999",
      date: "2 Nov 2025, 9:00 AM",
      status: "completed" as const,
      items: [
        { id: 5, name: "Latte Helado", quantity: 1, price: 5.0 },
        { id: 6, name: "Sándwich Gourmet", quantity: 1, price: 7.5 },
      ],
      total: 12.5,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar isAuthenticated={true} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-serif text-4xl font-bold mb-8">Mis Órdenes</h1>

        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} {...order} />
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
