import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin, Users, Send } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function TripPlanner() {
  const [date, setDate] = useState<Date>();

  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pattern-dots pattern-white pattern-bg-transparent pattern-size-4 pattern-opacity-100" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm">Custom Trip</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-2 mb-6">Plan Your Dream Adventure</h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              Don't see a package that fits? Tell us where you want to go, and our expert travel designers will create a custom itinerary just for you.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-secondary" />
                <span>Personalized itinerary based on your interests</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-secondary" />
                <span>Flexible dates and duration</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-secondary" />
                <span>Accommodation options to suit your budget</span>
              </li>
            </ul>
          </div>

          <div className="bg-white text-foreground p-8 rounded-2xl shadow-2xl">
            <h3 className="text-2xl font-bold font-display mb-6">Start Planning</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Destination</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bali">Bali</SelectItem>
                      <SelectItem value="bromo">Bromo</SelectItem>
                      <SelectItem value="jogja">Yogyakarta</SelectItem>
                      <SelectItem value="komodo">Labuan Bajo</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Travelers</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input type="number" placeholder="2" className="pl-10" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Preferred Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Contact Info (WhatsApp/Email)</Label>
                <Input placeholder="So we can send your itinerary" />
              </div>

              <Button className="w-full h-12 text-lg gap-2 bg-secondary hover:bg-secondary/90 text-white font-bold">
                <Send className="h-5 w-5" /> Request Quote
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
