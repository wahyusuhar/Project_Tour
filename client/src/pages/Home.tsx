import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { packages, jeeps } from "@/lib/mockData";
import PackageCard from "@/components/ui/PackageCard";
import JeepCard from "@/components/ui/JeepCard";
import FeaturesGrid from "@/components/home/FeaturesGrid";
import Testimonials from "@/components/home/Testimonials";
import TripPlanner from "@/components/home/TripPlanner";
import HeroSlider from "@/components/home/HeroSlider";
import DestinationsGrid from "@/components/home/DestinationsGrid";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const featuredPackages = packages.filter(p => p.featured);

  return (
    <Layout>
      {/* Hero Section with Slider */}
      <HeroSlider />

      {/* Destinations Grid (New Feature) */}
      <DestinationsGrid />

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
             <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-6 rounded-full font-bold shadow-2xl transition-transform hover:scale-105">
               Get in Touch
             </Button>
           </Link>
         </div>
       </section>
    </Layout>
  );
}
