import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Building2, Users, Calendar, Star, TrendingUp, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

interface Stats {
  totalApartments: number;
  availableApartments: number;
  totalUsers: number;
  pendingRequests: number;
  confirmedRequests: number;
  averageRating: number;
}

const AdminStats = () => {
  const [stats, setStats] = useState<Stats>({
    totalApartments: 0,
    availableApartments: 0,
    totalUsers: 0,
    pendingRequests: 0,
    confirmedRequests: 0,
    averageRating: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentRequests, setRecentRequests] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      // Fetch apartments count
      const { count: totalApartments } = await supabase
        .from("apartments")
        .select("*", { count: "exact", head: true });

      const { count: availableApartments } = await supabase
        .from("apartments")
        .select("*", { count: "exact", head: true })
        .eq("available", true);

      // Fetch users count
      const { count: totalUsers } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      // Fetch viewing requests
      const { count: pendingRequests } = await supabase
        .from("viewing_requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending");

      const { count: confirmedRequests } = await supabase
        .from("viewing_requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "confirmed");

      // Fetch testimonials for average rating
      const { data: testimonials } = await supabase
        .from("testimonials")
        .select("rating");

      const avgRating = testimonials?.length
        ? testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length
        : 0;

      // Fetch recent requests
      const { data: requests } = await supabase
        .from("viewing_requests")
        .select(`
          *,
          apartments:apartment_id (title, location)
        `)
        .order("created_at", { ascending: false })
        .limit(5);

      setStats({
        totalApartments: totalApartments || 0,
        availableApartments: availableApartments || 0,
        totalUsers: totalUsers || 0,
        pendingRequests: pendingRequests || 0,
        confirmedRequests: confirmedRequests || 0,
        averageRating: avgRating,
      });

      setRecentRequests(requests || []);
      setLoading(false);
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Apartments",
      value: stats.totalApartments,
      icon: Building2,
      description: `${stats.availableApartments} available`,
      color: "text-blue-500",
    },
    {
      title: "Registered Users",
      value: stats.totalUsers,
      icon: Users,
      description: "Total profiles",
      color: "text-green-500",
    },
    {
      title: "Pending Requests",
      value: stats.pendingRequests,
      icon: Calendar,
      description: `${stats.confirmedRequests} confirmed`,
      color: "text-orange-500",
    },
    {
      title: "Average Rating",
      value: stats.averageRating.toFixed(1),
      icon: Star,
      description: "From testimonials",
      color: "text-yellow-500",
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground mb-2">
          Dashboard Overview
        </h2>
        <p className="text-muted-foreground">
          Monitor your property management metrics at a glance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Recent Viewing Requests
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentRequests.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No viewing requests yet.
            </p>
          ) : (
            <div className="space-y-4">
              {recentRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {request.apartments?.title || "Unknown Apartment"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(request.preferred_date).toLocaleDateString()} at{" "}
                      {request.preferred_time}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      request.status === "pending"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                        : request.status === "confirmed"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {request.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminStats;
