import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  Users,
  Calendar,
  MessageSquare,
  Home,
  BarChart3,
  LogOut,
  ShieldX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import ApartmentsManager from "@/components/admin/ApartmentsManager";
import ViewingRequestsManager from "@/components/admin/ViewingRequestsManager";
import UsersManager from "@/components/admin/UsersManager";
import TestimonialsManager from "@/components/admin/TestimonialsManager";
import AdminStats from "@/components/admin/AdminStats";
import { useAdminCheck } from "@/hooks/useAdminCheck";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { isAdmin, loading, user } = useAdminCheck();
  const [activeTab, setActiveTab] = useState("overview");

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  // Redirect if not authenticated
  if (!user) {
    navigate("/auth");
    return null;
  }

  // Show access denied if not admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4 p-8">
          <ShieldX className="w-16 h-16 mx-auto text-destructive" />
          <h1 className="font-serif text-2xl font-medium text-foreground">Access Denied</h1>
          <p className="text-muted-foreground max-w-md">
            You don't have administrator privileges to access this dashboard.
            Please contact an administrator if you believe this is an error.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button variant="outline" onClick={() => navigate("/")}>
              <Home size={18} className="mr-2" />
              Back to Home
            </Button>
            <Button variant="ghost" onClick={handleSignOut}>
              <LogOut size={18} className="mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "apartments", label: "Apartments", icon: Building2 },
    { id: "requests", label: "Viewing Requests", icon: Calendar },
    { id: "users", label: "Users", icon: Users },
    { id: "testimonials", label: "Testimonials", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-card border-r border-border">
        <div className="p-6 border-b border-border">
          <h1 className="font-serif text-xl font-medium text-foreground">Maison Admin</h1>
          <p className="text-xs text-muted-foreground mt-1">Property Management</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={() => navigate("/")}
          >
            <Home size={18} className="mr-2" />
            Back to Site
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:text-destructive"
            onClick={handleSignOut}
          >
            <LogOut size={18} className="mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-card">
          <h1 className="font-serif text-lg font-medium">Maison Admin</h1>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <Home size={20} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut size={20} />
            </Button>
          </div>
        </header>

        {/* Mobile Tabs */}
        <div className="lg:hidden overflow-x-auto border-b border-border bg-card">
          <div className="flex p-2 gap-1 min-w-max">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 lg:p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "overview" && <AdminStats />}
            {activeTab === "apartments" && <ApartmentsManager />}
            {activeTab === "requests" && <ViewingRequestsManager />}
            {activeTab === "users" && <UsersManager />}
            {activeTab === "testimonials" && <TestimonialsManager />}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
