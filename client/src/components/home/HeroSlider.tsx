import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MapPin, Calendar, Users, Search } from "lucide-react";

// Images
import heroImage from '@assets/generated_images/scenic_mountain_landscape_at_sunrise_for_travel_hero_banner.png';
import baliImage from '@assets/generated_images/tropical_beach_in_bali_with_turquoise_water.png';
import templeImage from '@assets/generated_images/majestic_ancient_stone_temple_at_sunrise.png';

const slides = [
  {
    id: 1,
    image: baliImage,
    title: "Paradise Found",
    subtitle: "Experience the magic of Bali's pristine beaches",
    cta: "Explore Bali"
  },
  {
    id: 2,
    image: heroImage,
    title: "Mountain Adventures",
    subtitle: "Conquer the peaks of Bromo and Semeru",
    cta: "Start Hiking"
  },
  {
    id: 3,
    image: templeImage,
    title: "Cultural Heritage",
    subtitle: "Discover the ancient history of Java",
    cta: "Visit Temples"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100vh] w-full overflow-hidden">
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white pt-20">
        <motion.div
          key={`text-${current}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-black/30 backdrop-blur-md border border-white/30 text-sm font-medium mb-6 tracking-wide text-white drop-shadow-sm">
             Wanderlust Travel
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-6 tracking-tight drop-shadow-xl text-white">
            {slides[current].title}
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-medium text-white drop-shadow-lg">
            {slides[current].subtitle}
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link href="/packages">
              <Button size="lg" className="rounded-full px-8 py-7 text-lg bg-primary hover:bg-primary/90 border-none shadow-glow transition-transform hover:scale-105">
                {slides[current].cta}
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="rounded-full px-8 py-7 text-lg bg-white/10 backdrop-blur-sm border-white/50 text-white hover:bg-white/20 transition-transform hover:scale-105">
                Plan My Trip
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Search Bar (Floating) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:flex absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-5xl bg-white/95 backdrop-blur-xl rounded-full shadow-2xl p-2 items-center border border-white/20"
        >
           <div className="flex-1 px-6 border-r border-gray-100 py-2">
             <label className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest block mb-1">Destination</label>
             <div className="flex items-center gap-2 text-foreground font-semibold">
               <MapPin className="h-4 w-4 text-secondary" />
               <input type="text" placeholder="Where to go?" className="bg-transparent border-none outline-none w-full text-sm placeholder:font-normal" />
             </div>
           </div>
           <div className="flex-1 px-6 border-r border-gray-100 py-2">
             <label className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest block mb-1">Check In</label>
             <div className="flex items-center gap-2 text-foreground font-semibold">
               <Calendar className="h-4 w-4 text-secondary" />
               <input type="text" placeholder="Add dates" className="bg-transparent border-none outline-none w-full text-sm placeholder:font-normal" />
             </div>
           </div>
           <div className="flex-1 px-6 py-2">
             <label className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest block mb-1">Travelers</label>
             <div className="flex items-center gap-2 text-foreground font-semibold">
               <Users className="h-4 w-4 text-secondary" />
               <input type="text" placeholder="Add guests" className="bg-transparent border-none outline-none w-full text-sm placeholder:font-normal" />
             </div>
           </div>
           <Button size="lg" className="rounded-full h-14 w-14 p-0 bg-secondary hover:bg-secondary/90 shadow-lg shrink-0 mr-1">
             <Search className="h-6 w-6 text-white" />
           </Button>
        </motion.div>

        {/* Slide Indicators */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                current === idx ? "bg-white h-8" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
