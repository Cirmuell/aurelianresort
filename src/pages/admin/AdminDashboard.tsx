import { useState, useEffect } from "react";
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
  UserPlus,
  GitBranch,
  MessageCircle,
  CheckSquare,
  Briefcase,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import ApartmentsManager from "@/components/admin/ApartmentsManager";
import ViewingRequestsManager from "@/components/admin/ViewingRequestsManager";
import UsersManager from "@/components/admin/UsersManager";
import TestimonialsManager from "@/components/admin/TestimonialsManager";
import AdminStats from "@/components/admin/AdminStats";
import MessagesManager from "@/components/admin/MessagesManager";
import CRMDashboard from "@/components/admin/crm/CRMDashboard";
import LeadsManager from "@/components/admin/crm/LeadsManager";
import PipelineView from "@/components/admin/crm/PipelineView";
import InteractionsManager from "@/components/admin/crm/InteractionsManager";
import TasksManager from "@/components/admin/crm/TasksManager";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      setLoading(false);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!session?.user) {
          navigate("/auth");
        } else {
          setUser(session.user);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [navigate]);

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

  const menuItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "messages", label: "Messages", icon: Mail },
    { id: "apartments", label: "Rooms & Suites", icon: Building2 },
    { id: "requests", label: "Reservations", icon: Calendar },
    { id: "users", label: "Guests", icon: Users },
    { id: "testimonials", label: "Reviews", icon: MessageSquare },
  ];

  const crmMenuItems = [
    { id: "crm-dashboard", label: "Guest Relations", icon: Briefcase },
    { id: "crm-leads", label: "Guest Inquiries", icon: UserPlus },
    { id: "crm-pipeline", label: "Booking Pipeline", icon: GitBranch },
    { id: "crm-interactions", label: "Communications", icon: MessageCircle },
    { id: "crm-tasks", label: "Tasks", icon: CheckSquare },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-card border-r border-border">
        <div className="p-6 border-b border-border">
          <h1 className="font-serif text-xl font-medium text-foreground">Aurelian Admin</h1>
          <p className="text-xs text-muted-foreground mt-1">Hotel Management</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {/* Property Management Section */}
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-2">
            Property Management
          </p>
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

          {/* CRM Section */}
          <div className="pt-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-2">
              CRM
            </p>
            {crmMenuItems.map((item) => (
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
          </div>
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
          <h1 className="font-serif text-lg font-medium">Aurelian Admin</h1>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <Home size={20} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut size={20} />
            </Button>
          </div>
        </header>

        {/* Mobile Tabs - Property Management */}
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

        {/* Mobile Tabs - CRM */}
        <div className="lg:hidden overflow-x-auto border-b border-border bg-muted/50">
          <div className="flex p-2 gap-1 min-w-max">
            {crmMenuItems.map((item) => (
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
            {/* Property Management */}
            {activeTab === "overview" && <AdminStats />}
            {activeTab === "messages" && <MessagesManager />}
            {activeTab === "apartments" && <ApartmentsManager />}
            {activeTab === "requests" && <ViewingRequestsManager />}
            {activeTab === "users" && <UsersManager />}
            {activeTab === "testimonials" && <TestimonialsManager />}
            
            {/* CRM */}
            {activeTab === "crm-dashboard" && <CRMDashboard />}
            {activeTab === "crm-leads" && <LeadsManager />}
            {activeTab === "crm-pipeline" && <PipelineView />}
            {activeTab === "crm-interactions" && <InteractionsManager />}
            {activeTab === "crm-tasks" && <TasksManager />}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
