import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Phone, User, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <a className={cn(
                "text-2xl font-bold font-display tracking-tight transition-colors",
                scrolled ? "text-primary" : "text-white"
              )}>
              Wanderlust<span className="text-secondary">.</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/">
                     <a className={cn(
                        "text-sm font-medium transition-colors hover:text-secondary px-4 py-2",
                        location === "/" ? "font-bold" : "",
                        scrolled ? "text-foreground" : "text-white/90"
                      )}>
                        Home
                     </a>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={cn(
                    "bg-transparent hover:bg-transparent hover:text-secondary focus:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent",
                    scrolled ? "text-foreground" : "text-white/90"
                  )}>
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <a
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-primary/50 to-primary p-6 no-underline outline-none focus:shadow-md"
                            href="/packages"
                          >
                            <div className="mb-2 mt-4 text-lg font-medium text-white">
                              Tour Packages
                            </div>
                            <p className="text-sm leading-tight text-white/90">
                              Explore our curated list of destinations and premium tour packages.
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <Link href="/packages">
                          <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                            <div className="text-sm font-medium leading-none">All Packages</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              View all available tour destinations
                            </p>
                          </a>
                        </Link>
                      </li>
                      <li>
                        <Link href="/jeep-rental">
                          <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                            <div className="text-sm font-medium leading-none">Jeep Rental</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Rent 4x4 vehicles for offroad adventures
                            </p>
                          </a>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/gallery">
                     <a className={cn(
                        "text-sm font-medium transition-colors hover:text-secondary px-4 py-2",
                        location === "/gallery" ? "font-bold" : "",
                        scrolled ? "text-foreground" : "text-white/90"
                      )}>
                        Gallery
                     </a>
                  </Link>
                </NavigationMenuItem>

                 <NavigationMenuItem>
                  <Link href="/contact">
                     <a className={cn(
                        "text-sm font-medium transition-colors hover:text-secondary px-4 py-2",
                        location === "/contact" ? "font-bold" : "",
                        scrolled ? "text-foreground" : "text-white/90"
                      )}>
                        Contact
                     </a>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-3 ml-4">
              <Link href="/admin/login">
                <Button variant="ghost" size="sm" className={cn(
                  "gap-2 hover:bg-white/10",
                   scrolled ? "text-foreground hover:bg-primary/5" : "text-white"
                )}>
                  <User className="h-4 w-4" /> Login
                </Button>
              </Link>
              <Button size="sm" className="gap-2 bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20">
                <Phone className="h-4 w-4" /> Book Now
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              "md:hidden p-2 transition-colors",
              scrolled ? "text-foreground" : "text-white"
            )}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top-5 absolute w-full top-full left-0">
           <Link href="/">
            <a className="block py-2 text-base font-medium text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </Link>
          <div className="py-2 space-y-2">
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Services</span>
            <Link href="/packages">
              <a className="block py-2 pl-4 text-base text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
                Tour Packages
              </a>
            </Link>
            <Link href="/jeep-rental">
              <a className="block py-2 pl-4 text-base text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
                Jeep Rental
              </a>
            </Link>
          </div>
          <Link href="/gallery">
            <a className="block py-2 text-base font-medium text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              Gallery
            </a>
          </Link>
          <Link href="/contact">
            <a className="block py-2 text-base font-medium text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </Link>
          <div className="pt-4 border-t flex flex-col gap-3">
             <Link href="/admin/login">
              <Button variant="outline" className="w-full justify-start gap-2">
                <User className="h-4 w-4" /> Login
              </Button>
            </Link>
             <Button className="w-full gap-2 bg-secondary text-white hover:bg-secondary/90">
                <Phone className="h-4 w-4" /> Book Now
              </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
