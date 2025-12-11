import AdminLayout from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { gallery } from "@/lib/mockData";
import { Plus, Trash2 } from "lucide-react";

export default function ManageGallery() {
  return (
    <AdminLayout title="Manage Gallery">
      <div className="flex justify-end mb-6">
        <Button className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Upload New Photo
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {gallery.map((item) => (
          <div key={item.id} className="group relative rounded-lg overflow-hidden border shadow-sm aspect-square">
            <img 
              src={item.url} 
              alt={item.caption} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4">
              <p className="text-white text-sm font-medium text-center">{item.caption}</p>
              <Button variant="destructive" size="sm" className="h-8">
                <Trash2 className="h-4 w-4 mr-2" /> Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
