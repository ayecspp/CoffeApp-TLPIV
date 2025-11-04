import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface OrderItem {
  id: number | string;
  name: string;
  quantity: number;
  price: number;
}

interface OrderCardProps {
  id: number | string;
  orderNumber: string;
  date: string;
  status: "pending" | "preparing" | "ready" | "completed";
  items: OrderItem[];
  total: number;
}

const statusConfig = {
  pending: { label: "Pendiente", className: "bg-yellow-500" },
  preparing: { label: "Preparando", className: "bg-blue-500" },
  ready: { label: "Listo", className: "bg-green-500" },
  completed: { label: "Completado", className: "bg-muted" },
};

export default function OrderCard({
  id,
  orderNumber,
  date,
  status,
  items,
  total,
}: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const statusInfo = statusConfig[status];

  return (
    <Card data-testid={`card-order-${id}`}>
      <CardHeader
        className="cursor-pointer hover-elevate active-elevate-2"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg" data-testid={`text-order-number-${id}`}>
              Orden #{orderNumber}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{date}</p>
          </div>
          <Badge className={statusInfo.className} data-testid={`badge-status-${id}`}>
            {statusInfo.label}
          </Badge>
          <div className="text-right">
            <p className="text-lg font-bold" data-testid={`text-order-total-${id}`}>
              ${total.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground">
              {items.length} {items.length === 1 ? "artículo" : "artículos"}
            </p>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
      </CardHeader>
      {isExpanded && (
        <CardContent className="pt-0">
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between text-sm"
                data-testid={`order-item-${item.id}`}
              >
                <span>
                  {item.quantity}x {item.name}
                </span>
                <span className="font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
