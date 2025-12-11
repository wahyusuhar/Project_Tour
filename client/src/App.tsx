import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Packages from "@/pages/Packages";
import JeepRental from "@/pages/JeepRental";
import Profile from "@/pages/Profile";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import PackageDetail from "@/pages/PackageDetail";

// Admin Pages
import AdminLogin from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import ManagePackages from "@/pages/admin/ManagePackages";
import ManageJeeps from "@/pages/admin/ManageJeeps";
import Messages from "@/pages/admin/Messages";
import ManageGallery from "@/pages/admin/ManageGallery";
import ManageProfile from "@/pages/admin/ManageProfile";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/packages" component={Packages} />
      <Route path="/packages/:id" component={PackageDetail} />
      <Route path="/jeep-rental" component={JeepRental} />
      <Route path="/profile" component={Profile} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/contact" component={Contact} />

      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={Dashboard} />
      <Route path="/admin/packages" component={ManagePackages} />
      <Route path="/admin/jeeps" component={ManageJeeps} />
      <Route path="/admin/messages" component={Messages} />
      <Route path="/admin/gallery" component={ManageGallery} />
      <Route path="/admin/profile" component={ManageProfile} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
