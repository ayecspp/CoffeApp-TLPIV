import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

interface Order {
  id: number | string;
  orderNumber: string;
  customer: string;
  items: number;
  total: number;
  status: "pending" | "preparing" | "ready" | "completed";
  date: string;
}

interface OrdersTableProps {
  orders: Order[];
  onStatusChange?: (id: number | string, status: string) => void;
  onViewDetails?: (id: number | string) => void;
}

const statusConfig = {
  pending: { label: "Pendiente", className: "bg-yellow-500" },
  preparing: { label: "Preparando", className: "bg-blue-500" },
  ready: { label: "Listo", className: "bg-green-500" },
  completed: { label: "Completado", className: "bg-muted" },
};

export default function OrdersTable({
  orders,
  onStatusChange,
  onViewDetails,
}: OrdersTableProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Orden #</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Artículos</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} data-testid={`row-order-${order.id}`}>
              <TableCell className="font-medium" data-testid={`text-order-number-${order.id}`}>
                #{order.orderNumber}
              </TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.items}</TableCell>
              <TableCell data-testid={`text-order-total-${order.id}`}>
                ${order.total.toFixed(2)}
              </TableCell>
              <TableCell>
                <Select
                  value={order.status}
                  onValueChange={(value) => onStatusChange?.(order.id, value)}
                >
                  <SelectTrigger className="w-32" data-testid={`select-status-${order.id}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusConfig).map(([value, config]) => (
                      <SelectItem key={value} value={value}>
                        <Badge className={config.className}>
                          {config.label}
                        </Badge>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {order.date}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => onViewDetails?.(order.id)}
                  data-testid={`button-view-${order.id}`}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
