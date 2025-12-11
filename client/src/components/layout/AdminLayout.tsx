import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Package, 
  Car, 
  Image as ImageIcon, 
  FileText, 
  MessageSquare, 
  LogOut 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AdminLayoutProps {
  children: ReactNode;
  title: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setLocation("/admin/login");
  };

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Packages", path: "/admin/packages", icon: Package },
    { name: "Jeeps", path: "/admin/jeeps", icon: Car },
    { name: "Gallery", path: "/admin/gallery", icon: ImageIcon },
    { name: "Profile", path: "/admin/profile", icon: FileText },
    { name: "Messages", path: "/admin/messages", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen flex bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r fixed h-full z-10 hidden md:block">
        <div className="h-16 flex items-center px-6 border-b">
          <span className="text-xl font-bold font-display text-primary">Wanderlust Admin</span>
        </div>
        <div className="p-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  location === item.path
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </a>
            </Link>
          ))}
        </div>
        <div className="absolute bottom-4 left-0 right-0 p-4">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-2" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-display">{title}</h1>
          <div className="md:hidden">
            {/* Mobile menu trigger could go here */}
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
