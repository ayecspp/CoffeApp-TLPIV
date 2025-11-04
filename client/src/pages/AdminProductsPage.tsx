import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminSidebar from "@/components/AdminSidebar";
import ProductForm from "@/components/ProductForm";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Trash2, Plus } from "lucide-react";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";
import espressoImage from "@assets/generated_images/Espresso_product_photo_1beade8b.png";
import croissantImage from "@assets/generated_images/Croissant_product_photo_c6aa9e51.png";

export default function AdminProductsPage() {
  const [showForm, setShowForm] = useState(false);
  const [products] = useState([
    {
      id: 1,
      name: "Cappuccino",
      category: "Café",
      price: 4.5,
      image: cappuccinoImage,
    },
    {
      id: 2,
      name: "Espresso",
      category: "Café",
      price: 3.0,
      image: espressoImage,
    },
    {
      id: 3,
      name: "Croissant",
      category: "Pastelería",
      price: 3.0,
      image: croissantImage,
    },
  ]);

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AdminSidebar onLogout={() => console.log("Logout")} />
        <div className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="font-serif text-2xl font-bold">Productos</h1>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="gap-2"
              data-testid="button-add-product"
            >
              <Plus className="w-4 h-4" />
              Nuevo Producto
            </Button>
          </header>
          <main className="flex-1 overflow-auto p-8">
            {showForm ? (
              <ProductForm
                onSubmit={(data) => {
                  console.log("Submit product:", data);
                  setShowForm(false);
                }}
                onCancel={() => setShowForm(false)}
              />
            ) : (
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Imagen</TableHead>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Categoría</TableHead>
                      <TableHead>Precio</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id} data-testid={`row-product-${product.id}`}>
                        <TableCell>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          {product.name}
                        </TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>${product.price.toFixed(2)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => console.log("Edit", product.id)}
                              data-testid={`button-edit-${product.id}`}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => console.log("Delete", product.id)}
                              data-testid={`button-delete-${product.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
