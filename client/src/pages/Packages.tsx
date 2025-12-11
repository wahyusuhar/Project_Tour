import Layout from "@/components/layout/Layout";
import PackageCard from "@/components/ui/PackageCard";
import { packages } from "@/lib/mockData";

export default function Packages() {
  return (
    <Layout>
      <div className="bg-primary/5 py-20">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-5xl font-display font-bold mb-4">Tour Packages</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our carefully curated selection of travel packages designed to give you the best experience of Indonesia.
          </p>
        </div>
      </div>

      <div className="container px-4 mx-auto py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
