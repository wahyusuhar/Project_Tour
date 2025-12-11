import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Fuel, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { contact } from "@/lib/mockData";

interface JeepCardProps {
  jeep: {
    id: number;
    name: string;
    capacity: string;
    price: number;
    image: string;
    description: string;
  };
}

export default function JeepCard({ jeep }: JeepCardProps) {
  const whatsappUrl = `https://wa.me/${contact.phone}?text=${encodeURIComponent(
    `Hallo, saya ingin sewa jeep: ${jeep.name}\nHarga: Rp ${jeep.price.toLocaleString()}\nLama sewa: [durasi]`
  )}`;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden h-full flex flex-col border-none shadow-md hover:shadow-lg transition-shadow">
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={jeep.image} 
            alt={jeep.name} 
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
          />
        </div>
        
        <CardHeader className="p-5 pb-2">
          <h3 className="text-xl font-bold font-display">{jeep.name}</h3>
          <div className="flex gap-4 text-sm text-muted-foreground mt-2">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" /> {jeep.capacity}
            </div>
            <div className="flex items-center gap-1">
              <Fuel className="h-4 w-4" /> 4x4 Diesel
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-5 pt-2 flex-grow">
          <p className="text-sm text-muted-foreground mb-4">
            {jeep.description}
          </p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-primary">
              Rp {jeep.price.toLocaleString()}
            </span>
            <span className="text-xs text-muted-foreground">/ trip</span>
          </div>
        </CardContent>
        
        <CardFooter className="p-5 pt-0">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full">
            <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white">
              <MessageCircle className="h-4 w-4" /> Book via WhatsApp
            </Button>
          </a>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
