import OrderCard from "../OrderCard";
import { ThemeProvider } from "../ThemeProvider";

export default function OrderCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8 max-w-2xl space-y-4">
        <OrderCard
          id={1}
          orderNumber="1001"
          date="4 Nov 2025, 10:30 AM"
          status="preparing"
          items={[
            { id: 1, name: "Cappuccino", quantity: 2, price: 4.5 },
            { id: 2, name: "Croissant", quantity: 1, price: 3.0 },
          ]}
          total={12.0}
        />
        <OrderCard
          id={2}
          orderNumber="1000"
          date="3 Nov 2025, 3:15 PM"
          status="completed"
          items={[
            { id: 3, name: "Espresso", quantity: 1, price: 3.0 },
            { id: 4, name: "Muffin de Chocolate", quantity: 1, price: 3.5 },
          ]}
          total={6.5}
        />
      </div>
    </ThemeProvider>
  );
}
