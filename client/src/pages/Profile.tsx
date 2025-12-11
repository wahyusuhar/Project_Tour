import Layout from "@/components/layout/Layout";
import { profile } from "@/lib/mockData";

export default function Profile() {
  return (
    <Layout>
      <div className="bg-primary/5 py-20">
         <div className="container px-4 mx-auto text-center">
          <h1 className="text-5xl font-display font-bold mb-4">About Us</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get to know the team behind your next great adventure.
          </p>
        </div>
      </div>

      <div className="container px-4 mx-auto py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src={profile.image} 
              alt="Office" 
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
            />
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-display font-bold mb-4">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed">
                {profile.description}
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-display font-bold mb-4">Our History</h2>
              <p className="text-muted-foreground leading-relaxed">
                {profile.history}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              <div className="bg-secondary/10 p-6 rounded-xl border border-secondary/20">
                <h3 className="font-bold text-secondary text-xl mb-2">Our Vision</h3>
                <p className="text-sm text-foreground/80">{profile.vision}</p>
              </div>
              <div className="bg-primary/10 p-6 rounded-xl border border-primary/20">
                <h3 className="font-bold text-primary text-xl mb-2">Our Mission</h3>
                <p className="text-sm text-foreground/80">{profile.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
