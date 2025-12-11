import AdminLayout from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { jeeps } from "@/lib/mockData";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function ManageJeeps() {
  return (
    <AdminLayout title="Manage Jeep Rentals">
      <div className="flex justify-end mb-6">
        <Button className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Add New Jeep
        </Button>
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jeeps.map((jeep) => (
              <TableRow key={jeep.id}>
                <TableCell>
                  <img src={jeep.image} alt={jeep.name} className="h-12 w-16 object-cover rounded-md" />
                </TableCell>
                <TableCell className="font-medium">{jeep.name}</TableCell>
                <TableCell>{jeep.capacity}</TableCell>
                <TableCell>Rp {jeep.price.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}
