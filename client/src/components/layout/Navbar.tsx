import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Phone, User, Globe, Map } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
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

  const navbarClass = cn(
    "fixed top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
    scrolled
      ? "bg-white/95 backdrop-blur-md shadow-sm py-2 border-border/40"
      : "bg-transparent py-4"
  );

  const linkClass = (path: string) => cn(
    "text-sm font-medium transition-colors hover:text-secondary px-3 py-2 rounded-full",
    location === path ? "font-bold bg-white/10" : "",
    scrolled ? "text-foreground hover:bg-muted" : "text-white/90 hover:bg-white/10"
  );

  return (
    <nav className={navbarClass}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <a className={cn(
                "text-2xl font-bold font-display tracking-tight transition-colors flex items-center gap-1",
                scrolled ? "text-primary" : "text-white"
              )}>
              <Globe className="h-6 w-6 text-secondary" />
              Wanderlust
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/"><a className={linkClass("/")}>Home</a></Link>
            
            {/* Dropdown for Destinations */}
             <NavigationMenu>
              <NavigationMenuList>
                 <NavigationMenuItem>
                  <NavigationMenuTrigger className={cn(
                    "bg-transparent hover:bg-white/10 hover:text-secondary focus:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent h-9 px-3 rounded-full",
                    scrolled ? "text-foreground hover:bg-muted" : "text-white/90"
                  )}>
                    Destinations
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {["Bali", "Yogyakarta", "Bromo", "Labuan Bajo", "Raja Ampat", "Lombok"].map((place) => (
                        <li key={place}>
                          <NavigationMenuLink asChild>
                            <Link href={`/packages?dest=${place}`}>
                              <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                                <div className="text-sm font-medium leading-none flex items-center gap-2">
                                  <Map className="h-4 w-4 text-primary" /> {place}
                                </div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                  Explore packages in {place}
                                </p>
                              </a>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={cn(
                    "bg-transparent hover:bg-white/10 hover:text-secondary focus:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent h-9 px-3 rounded-full",
                    scrolled ? "text-foreground hover:bg-muted" : "text-white/90"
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
                              Premium Tours
                            </div>
                            <p className="text-sm leading-tight text-white/90">
                              All-inclusive packages for stress-free travel.
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <Link href="/jeep-rental">
                          <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                            <div className="text-sm font-medium leading-none">Jeep Rental</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              4x4 adventures for thrill seekers
                            </p>
                          </a>
                        </Link>
                      </li>
                      <li>
                         <Link href="/contact">
                          <a className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                            <div className="text-sm font-medium leading-none">Custom Trip</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Design your own itinerary
                            </p>
                          </a>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link href="/gallery"><a className={linkClass("/gallery")}>Gallery</a></Link>
            <Link href="/contact"><a className={linkClass("/contact")}>Contact</a></Link>
          </div>

           {/* Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/admin/login">
                <Button variant="ghost" size="sm" className={cn(
                  "gap-2 rounded-full",
                   scrolled ? "text-muted-foreground hover:text-primary hover:bg-primary/5" : "text-white/80 hover:text-white hover:bg-white/10"
                )}>
                  <User className="h-4 w-4" /> Login
                </Button>
              </Link>
              <Button size="sm" className="gap-2 bg-secondary hover:bg-secondary/90 text-white rounded-full px-5 shadow-lg shadow-secondary/20 transition-transform hover:scale-105">
                <Phone className="h-4 w-4" /> Book Now
              </Button>
            </div>

          {/* Mobile Menu Button */}
          <button
            className={cn(
              "lg:hidden p-2 transition-colors rounded-md hover:bg-white/10",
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
        <div className="lg:hidden border-t bg-white px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top-5 absolute w-full top-full left-0 max-h-[80vh] overflow-y-auto">
           <Link href="/">
            <a className="block py-3 text-base font-medium text-foreground hover:text-primary border-b border-gray-100" onClick={() => setIsOpen(false)}>
              Home
            </a>
          </Link>
          
          <div className="py-2 space-y-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2">Destinations</span>
             <div className="grid grid-cols-2 gap-2 pl-2">
                {["Bali", "Yogyakarta", "Bromo", "Labuan Bajo"].map(place => (
                   <Link key={place} href={`/packages?dest=${place}`}>
                    <a className="block py-2 text-sm text-foreground/80 hover:text-primary" onClick={() => setIsOpen(false)}>
                      {place}
                    </a>
                  </Link>
                ))}
             </div>
          </div>

          <div className="py-2 space-y-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2">Services</span>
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
            <a className="block py-3 text-base font-medium text-foreground hover:text-primary border-b border-gray-100" onClick={() => setIsOpen(false)}>
              Gallery
            </a>
          </Link>
          <Link href="/contact">
            <a className="block py-3 text-base font-medium text-foreground hover:text-primary" onClick={() => setIsOpen(false)}>
              Contact
            </a>
          </Link>
          <div className="pt-4 border-t flex flex-col gap-3">
             <Link href="/admin/login">
              <Button variant="outline" className="w-full justify-start gap-2 rounded-full">
                <User className="h-4 w-4" /> Login
              </Button>
            </Link>
             <Button className="w-full gap-2 bg-secondary text-white hover:bg-secondary/90 rounded-full h-11">
                <Phone className="h-4 w-4" /> Book Now
              </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
