import Layout from "@/components/layout/Layout";
import JeepCard from "@/components/ui/JeepCard";
import { jeeps } from "@/lib/mockData";

export default function JeepRental() {
  return (
    <Layout>
      <div className="bg-primary/5 py-20">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-5xl font-display font-bold mb-4">Jeep Rental</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore the rugged terrain with our reliable 4x4 jeeps. Perfect for Bromo sunrise tours and off-road adventures.
          </p>
        </div>
      </div>

      <div className="container px-4 mx-auto py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jeeps.map((jeep) => (
            <JeepCard key={jeep.id} jeep={jeep} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
