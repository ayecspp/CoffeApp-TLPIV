import StatsCard from "../StatsCard";
import { ThemeProvider } from "../ThemeProvider";
import { DollarSign, ShoppingBag, Package } from "lucide-react";

export default function StatsCardExample() {
  return (
    <ThemeProvider>
      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          title="Órdenes Hoy"
          value={24}
          icon={ShoppingBag}
          description="+12% desde ayer"
        />
        <StatsCard
          title="Ingresos"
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
      </div>
    </ThemeProvider>
  );
}
