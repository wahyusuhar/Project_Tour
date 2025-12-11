import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { packages, jeeps } from "@/lib/mockData";
import PackageCard from "@/components/ui/PackageCard";
import JeepCard from "@/components/ui/JeepCard";
import FeaturesGrid from "@/components/home/FeaturesGrid";
import Testimonials from "@/components/home/Testimonials";
import TripPlanner from "@/components/home/TripPlanner";
import { ArrowRight, ChevronDown, MapPin, Calendar, Users } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from '@assets/generated_images/scenic_mountain_landscape_at_sunrise_for_travel_hero_banner.png';

export default function Home() {
  const featuredPackages = packages.filter(p => p.featured);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Hero" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6">
              ✨ Discover Indonesia's Hidden Gems
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-6 tracking-tight leading-none drop-shadow-xl">
              Start Your <br/>
              <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-secondary to-orange-400">Next Adventure</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light text-white/90 leading-relaxed drop-shadow-md"
          >
            Premium tour packages and off-road jeep adventures tailored for the modern explorer.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/packages">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-7 rounded-full shadow-glow transition-all hover:scale-105">
                Explore Packages
              </Button>
            </Link>
            <Link href="/jeep-rental">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white/50 hover:bg-white/20 text-lg px-8 py-7 rounded-full hover:scale-105 transition-all">
                Rent a Jeep
              </Button>
            </Link>
          </motion.div>

          {/* Search Bar Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden md:flex absolute -bottom-16 left-1/2 -translate-x-1/2 w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-4 items-center gap-4 border border-border/50"
          >
            <div className="flex-1 px-4 border-r">
               <label className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Location</label>
               <div className="flex items-center gap-2 text-foreground font-medium">
                 <MapPin className="h-4 w-4 text-primary" />
                 <span>Where to?</span>
               </div>
            </div>
            <div className="flex-1 px-4 border-r">
               <label className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Date</label>
               <div className="flex items-center gap-2 text-foreground font-medium">
                 <Calendar className="h-4 w-4 text-primary" />
                 <span>Add dates</span>
               </div>
            </div>
            <div className="flex-1 px-4 border-r">
               <label className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Guests</label>
               <div className="flex items-center gap-2 text-foreground font-medium">
                 <Users className="h-4 w-4 text-primary" />
                 <span>Add guests</span>
               </div>
            </div>
            <Button size="lg" className="rounded-xl px-8 bg-secondary hover:bg-secondary/90 text-white font-bold">
              Search
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Spacer for Search Bar */}
      <div className="h-20 md:h-28 bg-background" />

      {/* Features Grid (Why Choose Us) */}
      <FeaturesGrid />

      {/* Featured Packages */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Destinations</span>
              <h2 className="text-4xl font-display font-bold text-foreground mt-2">Popular Packages</h2>
            </div>
            <Link href="/packages">
              <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Trip Planner (Lead Gen) */}
      <TripPlanner />

      {/* Jeep Rental Teaser */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 mx-auto">
           <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Adventure</span>
              <h2 className="text-4xl font-display font-bold text-foreground mt-2">Jeep Rental Fleet</h2>
            </div>
            <Link href="/jeep-rental">
              <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80">
                View All Jeeps <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jeeps.slice(0, 3).map((jeep) => (
              <JeepCard key={jeep.id} jeep={jeep} />
            ))}
          </div>
        </div>
      </section>

       {/* Testimonials */}
       <Testimonials />

       {/* CTA Section */}
       <section className="py-32 bg-primary relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 pattern-dots pattern-white pattern-bg-transparent pattern-size-4 pattern-opacity-100" />
         <div className="container px-4 mx-auto relative z-10 text-center">
           <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to start your adventure?</h2>
           <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10">
             Contact us today to customize your perfect trip. We're here to help you create memories that last a lifetime.
           </p>
           <Link href="/contact">
             <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-6 rounded-full font-bold shadow-2xl">
               Get in Touch
             </Button>
           </Link>
         </div>
       </section>
    </Layout>
  );
}
