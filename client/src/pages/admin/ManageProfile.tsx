import AdminLayout from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { profile } from "@/lib/mockData";

export default function ManageProfile() {
  return (
    <AdminLayout title="Edit Company Profile">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Company Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea defaultValue={profile.description} rows={4} />
            </div>
            <div className="space-y-2">
              <Label>History</Label>
              <Textarea defaultValue={profile.history} rows={4} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vision & Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Vision</Label>
              <Input defaultValue={profile.vision} />
            </div>
            <div className="space-y-2">
              <Label>Mission</Label>
              <Input defaultValue={profile.mission} />
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Office Photo</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex flex-col md:flex-row gap-6 items-start">
               <img src={profile.image} alt="Office" className="w-64 h-48 object-cover rounded-lg border" />
               <div className="space-y-4">
                 <Label>Update Photo URL</Label>
                 <Input defaultValue={profile.image} />
                 <Button>Update Photo</Button>
               </div>
             </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 flex justify-end">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Save Changes
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
