import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { packages, jeeps } from "@/lib/mockData";
import PackageCard from "@/components/ui/PackageCard";
import JeepCard from "@/components/ui/JeepCard";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from '@assets/generated_images/scenic_mountain_landscape_at_sunrise_for_travel_hero_banner.png';

export default function Home() {
  const featuredPackages = packages.filter(p => p.featured);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight leading-tight"
          >
            Discover the <span className="text-secondary">Extraordinary</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-light text-white/90"
          >
            Explore Indonesia's hidden gems with our premium tour packages and off-road adventures.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/packages">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg px-8 py-6 rounded-full">
                Explore Packages
              </Button>
            </Link>
            <Link href="/jeep-rental">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/20 text-lg px-8 py-6 rounded-full">
                Rent a Jeep
              </Button>
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/70"
        >
          <ChevronDown className="h-8 w-8" />
        </motion.div>
      </section>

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

      {/* Jeep Rental Teaser */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 mx-auto">
           <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Adventure</span>
              <h2 className="text-4xl font-display font-bold text-foreground mt-2">Jeep Rental</h2>
            </div>
            <Link href="/jeep-rental">
              <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80">
                View All Jeeps <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jeeps.slice(0, 2).map((jeep) => (
              <JeepCard key={jeep.id} jeep={jeep} />
            ))}
          </div>
        </div>
      </section>

       {/* CTA Section */}
       <section className="py-32 bg-primary relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 pattern-dots pattern-white pattern-bg-transparent pattern-size-4 pattern-opacity-100" />
         <div className="container px-4 mx-auto relative z-10 text-center">
           <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to start your adventure?</h2>
           <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10">
             Contact us today to customize your perfect trip. We're here to help you create memories that last a lifetime.
           </p>
           <Link href="/contact">
             <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-6 rounded-full font-bold">
               Get in Touch
             </Button>
           </Link>
         </div>
       </section>
    </Layout>
  );
}
