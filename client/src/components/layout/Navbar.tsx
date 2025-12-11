import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Packages", path: "/packages" },
    { name: "Jeep Rental", path: "/jeep-rental" },
    { name: "Gallery", path: "/gallery" },
    { name: "Profile", path: "/profile" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/">
            <a className="text-2xl font-bold font-display text-primary tracking-tight">
              Wanderlust<span className="text-secondary">.</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    location === item.path
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  )}
                >
                  {item.name}
                </a>
              </Link>
            ))}
            <Button size="sm" className="gap-2 bg-primary text-white hover:bg-primary/90">
              <Phone className="h-4 w-4" /> Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "block py-2 text-base font-medium transition-colors hover:text-primary",
                  location === item.path
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            </Link>
          ))}
           <Button className="w-full gap-2 bg-primary text-white hover:bg-primary/90">
              <Phone className="h-4 w-4" /> Book Now
            </Button>
        </div>
      )}
    </nav>
  );
}
