import Navbar from "../Navbar";
import { ThemeProvider } from "../ThemeProvider";

export default function NavbarExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar
          cartItemCount={3}
          onCartClick={() => console.log("Cart clicked")}
          onLoginClick={() => console.log("Login clicked")}
          isAuthenticated={true}
          userRole="customer"
        />
        <div className="p-8">
          <p className="text-muted-foreground">Content below navbar...</p>
        </div>
      </div>
    </ThemeProvider>
  );
}
