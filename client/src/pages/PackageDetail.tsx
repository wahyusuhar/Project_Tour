import Layout from "@/components/layout/Layout";
import { packages, contact } from "@/lib/mockData";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, CheckCircle, ArrowLeft, Calendar, User } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function PackageDetail() {
  const [match, params] = useRoute("/packages/:id");
  const pkg = packages.find(p => p.id === Number(params?.id));

  if (!pkg) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Package not found</h1>
          <Link href="/packages">
            <Button>Back to Packages</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const whatsappUrl = `https://wa.me/${contact.phone}?text=${encodeURIComponent(
    `Hallo, saya ingin memesan paket: ${pkg.name}\nHarga: Rp ${pkg.price.toLocaleString()}\nTanggal pergi: [tanggal]\nJumlah orang: [jumlah]`
  )}`;

  return (
    <Layout>
      <div className="container px-4 mx-auto py-10">
        <Link href="/packages">
          <a className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to All Packages
          </a>
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Gallery */}
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
            </div>
            
            {/* Gallery Grid (Simple) */}
            <div className="grid grid-cols-3 gap-4">
              {pkg.gallery.map((img, idx) => (
                <div key={idx} className="rounded-lg overflow-hidden aspect-square shadow-sm cursor-pointer hover:opacity-80 transition-opacity">
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Details */}
          <div>
            <Badge className="mb-4 bg-secondary text-white hover:bg-secondary/90 text-sm px-3 py-1">
              {pkg.location}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">{pkg.name}</h1>
            
            <div className="flex flex-wrap gap-6 text-muted-foreground mb-8 text-sm md:text-base border-b pb-8">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" /> {pkg.duration}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> {pkg.location}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {pkg.description}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">Included Facilities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.facilities.map((facility, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    {facility}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold mb-4">Itinerary</h3>
              <div className="space-y-4 border-l-2 border-primary/20 pl-6 ml-2">
                {pkg.itinerary.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full bg-primary border-4 border-white shadow-sm" />
                    <h4 className="font-bold text-primary">Day {item.day}</h4>
                    <p className="text-muted-foreground">{item.activity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted/30 p-6 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-sm text-muted-foreground block">Starting price from</span>
                <span className="text-3xl font-bold text-primary">Rp {pkg.price.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground"> / person</span>
              </div>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20">
                  Book via WhatsApp
                </Button>
              </a>
            </div>

          </div>
        </div>
      </div>
    </Layout>
  );
}
