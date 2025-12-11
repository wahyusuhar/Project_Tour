import Layout from "@/components/layout/Layout";
import { gallery } from "@/lib/mockData";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

export default function Gallery() {
  return (
    <Layout>
       <div className="bg-primary/5 py-20">
         <div className="container px-4 mx-auto text-center">
          <h1 className="text-5xl font-display font-bold mb-4">Our Gallery</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A glimpse into the unforgettable moments we've created for our travelers.
          </p>
        </div>
      </div>

      <div className="container px-4 mx-auto py-20">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {gallery.map((item) => (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <div className="break-inside-avoid relative group cursor-zoom-in rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                  <img 
                    src={item.url} 
                    alt={item.caption} 
                    className="w-full h-auto transform transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium text-lg">{item.caption}</span>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0">
                <img 
                  src={item.url} 
                  alt={item.caption} 
                  className="w-full h-auto rounded-lg shadow-2xl"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </Layout>
  );
}
