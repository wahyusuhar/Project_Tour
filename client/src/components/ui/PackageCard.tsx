import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { contact } from "@/lib/mockData";

interface PackageCardProps {
  pkg: {
    id: number;
    name: string;
    location: string;
    duration: string;
    price: number;
    image: string;
    description: string;
  };
}

export default function PackageCard({ pkg }: PackageCardProps) {
  const whatsappUrl = `https://wa.me/${contact.phone}?text=${encodeURIComponent(
    `Hallo, saya ingin memesan paket: ${pkg.name}\nHarga: Rp ${pkg.price.toLocaleString()}\nTanggal pergi: [tanggal]\nJumlah orang: [jumlah]`
  )}`;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden h-full flex flex-col border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
        <div className="relative aspect-[4/3] overflow-hidden group">
          <img 
            src={pkg.image} 
            alt={pkg.name} 
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Badge className="absolute top-4 right-4 bg-white/90 text-primary hover:bg-white">
            {pkg.location}
          </Badge>
        </div>
        
        <CardHeader className="p-5 pb-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Clock className="h-3 w-3" /> {pkg.duration}
            <span className="mx-1">•</span>
            <MapPin className="h-3 w-3" /> {pkg.location}
          </div>
          <h3 className="text-xl font-bold font-display line-clamp-1 group-hover:text-primary transition-colors">
            {pkg.name}
          </h3>
        </CardHeader>
        
        <CardContent className="p-5 pt-2 flex-grow">
          <p className="text-muted-foreground text-sm line-clamp-2">
            {pkg.description}
          </p>
          <div className="mt-4">
            <span className="text-xs text-muted-foreground block uppercase tracking-wider">Starting from</span>
            <span className="text-2xl font-bold text-secondary">
              Rp {pkg.price.toLocaleString()}
            </span>
          </div>
        </CardContent>
        
        <CardFooter className="p-5 pt-0 gap-3">
          <Link href={`/packages/${pkg.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              Details
            </Button>
          </Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
             <Button className="w-full bg-primary hover:bg-primary/90">
              Book Now
            </Button>
          </a>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
