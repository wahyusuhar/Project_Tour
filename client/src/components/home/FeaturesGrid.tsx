import { ShieldCheck, Heart, Map, Clock, Award, Users } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Reliable",
    description: "Your safety is our priority. We use well-maintained vehicles and experienced guides."
  },
  {
    icon: Map,
    title: "Curated Itineraries",
    description: "Every trip is carefully planned to give you the best experience of each destination."
  },
  {
    icon: Heart,
    title: "Passionate Team",
    description: "We love what we do and it shows. Our team is dedicated to making your trip memorable."
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "We're here for you around the clock. Need help during your trip? Just give us a call."
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Premium experiences at competitive prices. No hidden fees."
  },
  {
    icon: Users,
    title: "Small Groups",
    description: "We keep our tour groups small for a more intimate and personalized experience."
  }
];

export default function FeaturesGrid() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold uppercase tracking-widest text-sm">Why Choose Us</span>
          <h2 className="text-4xl font-display font-bold text-foreground mt-2">The Wanderlust Difference</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary/10"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
