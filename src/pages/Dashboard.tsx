import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Calendar, User, LogOut, Trash2 } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Favorite {
  id: string;
  apartment: {
    id: string;
    title: string;
    slug: string;
    location: string;
    price_monthly: number;
    images: string[] | null;
  };
}

interface ViewingRequest {
  id: string;
  preferred_date: string;
  preferred_time: string;
  status: string;
  apartment: {
    id: string;
    title: string;
    slug: string;
    location: string;
  };
}

interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  preferred_locations: string[] | null;
  budget_min: number | null;
  budget_max: number | null;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [viewingRequests, setViewingRequests] = useState<ViewingRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.user) {
        navigate("/auth");
        return;
      }

      setUser(session.user);
      await fetchUserData(session.user.id);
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

  const fetchUserData = async (userId: string) => {
    // Fetch profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    setProfile(profileData);

    // Fetch favorites with apartment details
    const { data: favoritesData } = await supabase
      .from("favorites")
      .select(`
        id,
        apartment:apartments(id, title, slug, location, price_monthly, images)
      `)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setFavorites((favoritesData as any) || []);

    // Fetch viewing requests with apartment details
    const { data: requestsData } = await supabase
      .from("viewing_requests")
      .select(`
        id,
        preferred_date,
        preferred_time,
        status,
        apartment:apartments(id, title, slug, location)
      `)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setViewingRequests((requestsData as any) || []);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
    toast({
      title: "Signed out",
      description: "You have been successfully signed out.",
    });
  };

  const removeFavorite = async (favoriteId: string) => {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("id", favoriteId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to remove from favorites.",
        variant: "destructive",
      });
    } else {
      setFavorites((prev) => prev.filter((f) => f.id !== favoriteId));
      toast({
        title: "Removed",
        description: "Apartment removed from favorites.",
      });
    }
  };

  const cancelRequest = async (requestId: string) => {
    const { error } = await supabase
      .from("viewing_requests")
      .update({ status: "cancelled" })
      .eq("id", requestId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to cancel viewing request.",
        variant: "destructive",
      });
    } else {
      setViewingRequests((prev) =>
        prev.map((r) =>
          r.id === requestId ? { ...r, status: "cancelled" } : r
        )
      );
      toast({
        title: "Cancelled",
        description: "Viewing request has been cancelled.",
      });
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="animate-pulse space-y-8">
              <div className="h-8 bg-muted rounded w-1/3" />
              <div className="h-64 bg-muted rounded" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="font-serif text-3xl lg:text-4xl font-medium text-foreground mb-2">
                Welcome, {profile?.full_name || "there"}
              </h1>
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="self-start"
            >
              <LogOut size={18} className="mr-2" />
              Sign Out
            </Button>
          </motion.div>

          {/* Tabs */}
          <Tabs defaultValue="favorites" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="favorites" className="gap-2">
                <Heart size={16} />
                Favorites ({favorites.length})
              </TabsTrigger>
              <TabsTrigger value="viewings" className="gap-2">
                <Calendar size={16} />
                Viewing Requests ({viewingRequests.length})
              </TabsTrigger>
              <TabsTrigger value="profile" className="gap-2">
                <User size={16} />
                Profile
              </TabsTrigger>
            </TabsList>

            {/* Favorites Tab */}
            <TabsContent value="favorites">
              {favorites.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <Heart size={48} className="mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-xl text-muted-foreground mb-2">
                    No favorites yet
                  </p>
                  <p className="text-muted-foreground mb-6">
                    Start exploring apartments and save your favorites here.
                  </p>
                  <Button onClick={() => navigate("/apartments")}>
                    Browse Apartments
                  </Button>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((favorite, index) => (
                    <motion.div
                      key={favorite.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card border border-border rounded-2xl overflow-hidden group"
                    >
                      <div
                        className="aspect-video bg-muted cursor-pointer"
                        onClick={() =>
                          navigate(`/apartments/${favorite.apartment.slug}`)
                        }
                      >
                        <img
                          src={favorite.apartment.images?.[0] || "/placeholder.svg"}
                          alt={favorite.apartment.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-sm text-muted-foreground mb-1">
                          {favorite.apartment.location}
                        </p>
                        <h3
                          className="font-serif text-lg font-medium text-foreground mb-2 cursor-pointer hover:text-accent transition-colors"
                          onClick={() =>
                            navigate(`/apartments/${favorite.apartment.slug}`)
                          }
                        >
                          {favorite.apartment.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <p className="font-medium">
                            {formatPrice(favorite.apartment.price_monthly)}
                            <span className="text-sm text-muted-foreground font-normal">
                              /mo
                            </span>
                          </p>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFavorite(favorite.id)}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 size={18} />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Viewing Requests Tab */}
            <TabsContent value="viewings">
              {viewingRequests.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <Calendar size={48} className="mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-xl text-muted-foreground mb-2">
                    No viewing requests
                  </p>
                  <p className="text-muted-foreground mb-6">
                    Schedule a viewing for any apartment you're interested in.
                  </p>
                  <Button onClick={() => navigate("/apartments")}>
                    Browse Apartments
                  </Button>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {viewingRequests.map((request, index) => (
                    <motion.div
                      key={request.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card border border-border rounded-xl p-4 sm:p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <h3
                            className="font-serif text-lg font-medium text-foreground cursor-pointer hover:text-accent transition-colors"
                            onClick={() =>
                              navigate(`/apartments/${request.apartment.slug}`)
                            }
                          >
                            {request.apartment.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {request.apartment.location}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium capitalize self-start ${getStatusColor(
                            request.status
                          )}`}
                        >
                          {request.status}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>
                            {new Date(request.preferred_date).toLocaleDateString(
                              "en-US",
                              {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </span>
                          <span>{request.preferred_time}</span>
                        </div>
                        {request.status === "pending" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => cancelRequest(request.id)}
                          >
                            Cancel Request
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl"
              >
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="font-serif text-xl font-medium text-foreground mb-6">
                    Profile Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Full Name</p>
                      <p className="text-foreground">
                        {profile?.full_name || "Not set"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="text-foreground">{user?.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="text-foreground">
                        {profile?.phone || "Not set"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Preferred Locations
                      </p>
                      <p className="text-foreground">
                        {profile?.preferred_locations?.join(", ") || "Not set"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Budget Range</p>
                      <p className="text-foreground">
                        {profile?.budget_min && profile?.budget_max
                          ? `${formatPrice(profile.budget_min)} - ${formatPrice(
                              profile.budget_max
                            )}`
                          : "Not set"}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
