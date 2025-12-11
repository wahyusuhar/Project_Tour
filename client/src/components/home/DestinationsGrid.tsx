import { Link } from "wouter";
import { destinations } from "@/lib/mockData";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function DestinationsGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm">Explore by Location</span>
            <h2 className="text-4xl font-display font-bold text-foreground mt-2">Top Destinations</h2>
          </div>
          <Link href="/packages">
            <a className="hidden md:flex items-center gap-2 text-primary font-medium hover:underline">
              View All Destinations <ArrowRight className="h-4 w-4" />
            </a>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, idx) => (
            <Link key={dest.id} href={`/packages?dest=${dest.name}`}>
              <a className="group relative h-[400px] overflow-hidden rounded-2xl cursor-pointer block">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white/90 text-sm mb-1">{dest.packageCount} Packages</p>
                  <h3 className="text-2xl font-bold text-white font-display mb-2 drop-shadow-md">{dest.name}</h3>
                  <p className="text-white/90 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium">
                    {dest.description}
                  </p>
                </div>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
