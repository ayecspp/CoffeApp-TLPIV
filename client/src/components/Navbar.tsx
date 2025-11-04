import { ShoppingCart, Moon, Sun, User, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "./ThemeProvider";
import { Link } from "wouter";

interface NavbarProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onLoginClick?: () => void;
  isAuthenticated?: boolean;
  userRole?: "customer" | "admin";
}

export default function Navbar({
  cartItemCount = 0,
  onCartClick,
  onLoginClick,
  isAuthenticated = false,
  userRole = "customer",
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 cursor-pointer hover-elevate active-elevate-2 px-3 py-2 rounded-lg">
              <Coffee className="w-6 h-6 text-primary" />
              <span className="font-serif text-2xl font-bold">Café Artesano</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/menu" data-testid="link-menu">
              <span className="text-sm font-medium cursor-pointer hover-elevate active-elevate-2 px-3 py-2 rounded-lg">
                Menú
              </span>
            </Link>
            <Link href="/orders" data-testid="link-orders">
              <span className="text-sm font-medium cursor-pointer hover-elevate active-elevate-2 px-3 py-2 rounded-lg">
                Mis Órdenes
              </span>
            </Link>
            {userRole === "admin" && (
              <Link href="/admin" data-testid="link-admin">
                <span className="text-sm font-medium text-primary cursor-pointer hover-elevate active-elevate-2 px-3 py-2 rounded-lg">
                  Admin
                </span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </Button>

            {isAuthenticated ? (
              <>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={onCartClick}
                  className="relative"
                  data-testid="button-cart"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
                <Button size="icon" variant="ghost" data-testid="button-user">
                  <User className="w-5 h-5" />
                </Button>
              </>
            ) : (
              <Button onClick={onLoginClick} data-testid="button-login">
                Iniciar Sesión
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
