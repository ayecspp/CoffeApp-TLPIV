import { useState } from "react";
import Cart from "../Cart";
import { ThemeProvider } from "../ThemeProvider";
import cappuccinoImage from "@assets/generated_images/Cappuccino_product_photo_8937538a.png";
import croissantImage from "@assets/generated_images/Croissant_product_photo_c6aa9e51.png";

export default function CartExample() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Cappuccino",
      price: 4.5,
      quantity: 2,
      image: cappuccinoImage,
    },
    {
      id: 2,
      name: "Croissant",
      price: 3.0,
      quantity: 1,
      image: croissantImage,
    },
  ]);

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      setItems(items.filter((item) => item.id !== id));
    } else {
      setItems(
        items.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Cart
          isOpen={true}
          onClose={() => console.log("Close cart")}
          items={items}
          onUpdateQuantity={updateQuantity}
          onCheckout={() => console.log("Checkout")}
        />
      </div>
    </ThemeProvider>
  );
}
