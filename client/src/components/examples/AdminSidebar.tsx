import { SidebarProvider } from "@/components/ui/sidebar";
import AdminSidebar from "../AdminSidebar";
import { ThemeProvider } from "../ThemeProvider";

export default function AdminSidebarExample() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <ThemeProvider>
      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AdminSidebar onLogout={() => console.log("Logout")} />
          <div className="flex-1 p-8">
            <h1 className="text-2xl font-bold">Admin Content</h1>
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
