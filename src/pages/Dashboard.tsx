import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Calendar, User, LogOut, Trash2, Pencil, X, Check, MapPin, CreditCard } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import PaymentDialog from "@/components/PaymentDialog";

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
    price_monthly: number;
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

const locations = [
  "Manhattan",
  "Brooklyn",
  "SoHo",
  "Williamsburg",
  "Chelsea",
  "East Village",
  "Brooklyn Heights",
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [viewingRequests, setViewingRequests] = useState<ViewingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: "",
    phone: "",
    preferred_locations: [] as string[],
    budget_min: "",
    budget_max: "",
  });
  const [saving, setSaving] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentRequest, setPaymentRequest] = useState<ViewingRequest | null>(null);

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
    if (profileData) {
      setEditForm({
        full_name: profileData.full_name || "",
        phone: profileData.phone || "",
        preferred_locations: profileData.preferred_locations || [],
        budget_min: profileData.budget_min?.toString() || "",
        budget_max: profileData.budget_max?.toString() || "",
      });
    }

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
        apartment:apartments(id, title, slug, location, price_monthly)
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

  const handleLocationToggle = (location: string) => {
    setEditForm((prev) => ({
      ...prev,
      preferred_locations: prev.preferred_locations.includes(location)
        ? prev.preferred_locations.filter((l) => l !== location)
        : [...prev.preferred_locations, location],
    }));
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setSaving(true);

    const updates = {
      full_name: editForm.full_name || null,
      phone: editForm.phone || null,
      preferred_locations: editForm.preferred_locations.length > 0 ? editForm.preferred_locations : null,
      budget_min: editForm.budget_min ? parseInt(editForm.budget_min) : null,
      budget_max: editForm.budget_max ? parseInt(editForm.budget_max) : null,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("user_id", user.id);

    setSaving(false);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update profile.",
        variant: "destructive",
      });
    } else {
      setProfile((prev) => prev ? { ...prev, ...updates } : null);
      setIsEditing(false);
      toast({
        title: "Profile updated",
        description: "Your profile has been saved successfully.",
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
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      case "completed":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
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
    <div className="min-h-screen bg-background overflow-x-hidden">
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
            <div className="min-w-0">
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-2 truncate">
                Welcome, {profile?.full_name || "there"}
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base truncate">{user?.email}</p>
            </div>
            <Button
              variant="outline"
              onClick={handleSignOut}
              className="self-start flex-shrink-0"
            >
              <LogOut size={18} className="mr-2" />
              Sign Out
            </Button>
          </motion.div>

          {/* Tabs */}
          <Tabs defaultValue="favorites" className="w-full">
            <TabsList className="mb-8 w-full sm:w-auto flex overflow-x-auto">
              <TabsTrigger value="favorites" className="gap-1 sm:gap-2 text-xs sm:text-sm flex-shrink-0">
                <Heart size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Saved Rooms</span> ({favorites.length})
              </TabsTrigger>
              <TabsTrigger value="viewings" className="gap-1 sm:gap-2 text-xs sm:text-sm flex-shrink-0">
                <Calendar size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Reservations</span> ({viewingRequests.length})
              </TabsTrigger>
              <TabsTrigger value="profile" className="gap-1 sm:gap-2 text-xs sm:text-sm flex-shrink-0">
                <User size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Profile</span>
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
                    Start exploring rooms and save your favorites here.
                  </p>
                  <Button onClick={() => navigate("/apartments")}>
                    Browse Rooms
                  </Button>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
                        <p className="text-sm text-muted-foreground mb-1 truncate">
                          {favorite.apartment.location}
                        </p>
                        <h3
                          className="font-serif text-lg font-medium text-foreground mb-2 cursor-pointer hover:text-accent transition-colors truncate"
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

            {/* Reservations Tab */}
            <TabsContent value="viewings">
              {viewingRequests.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <Calendar size={48} className="mx-auto text-muted-foreground/50 mb-4" />
                  <p className="text-xl text-muted-foreground mb-2">
                    No reservations yet
                  </p>
                  <p className="text-muted-foreground mb-6">
                    Book your stay in any of our luxurious rooms.
                  </p>
                  <Button onClick={() => navigate("/apartments")}>
                    Browse Rooms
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
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                        <div className="min-w-0">
                          <h3
                            className="font-serif text-base sm:text-lg font-medium text-foreground cursor-pointer hover:text-accent transition-colors truncate"
                            onClick={() =>
                              navigate(`/apartments/${request.apartment.slug}`)
                            }
                          >
                            {request.apartment.title}
                          </h3>
                          <p className="text-sm text-muted-foreground truncate">
                            {request.apartment.location}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium capitalize self-start flex-shrink-0 ${getStatusColor(
                            request.status
                          )}`}
                        >
                          {request.status}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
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
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {request.status === "confirmed" && (
                            <Button
                              size="sm"
                              onClick={() => {
                                setPaymentRequest(request);
                                setPaymentOpen(true);
                              }}
                              className="bg-accent text-accent-foreground hover:bg-accent/90"
                            >
                              <CreditCard size={14} className="mr-1" />
                              Proceed to Payment
                            </Button>
                          )}
                          {request.status === "pending" && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => cancelRequest(request.id)}
                              className="self-start"
                            >
                              Cancel Request
                            </Button>
                          )}
                        </div>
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
                <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-xl font-medium text-foreground">
                      Profile Information
                    </h2>
                    {!isEditing ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditing(true)}
                      >
                        <Pencil size={16} className="mr-2" />
                        Edit
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setIsEditing(false);
                            if (profile) {
                              setEditForm({
                                full_name: profile.full_name || "",
                                phone: profile.phone || "",
                                preferred_locations: profile.preferred_locations || [],
                                budget_min: profile.budget_min?.toString() || "",
                                budget_max: profile.budget_max?.toString() || "",
                              });
                            }
                          }}
                        >
                          <X size={16} className="mr-1" />
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleSaveProfile}
                          disabled={saving}
                        >
                          <Check size={16} className="mr-1" />
                          {saving ? "Saving..." : "Save"}
                        </Button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="full_name">Full Name</Label>
                          <Input
                            id="full_name"
                            value={editForm.full_name}
                            onChange={(e) =>
                              setEditForm({ ...editForm, full_name: e.target.value })
                            }
                            placeholder="Enter your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            value={editForm.phone}
                            onChange={(e) =>
                              setEditForm({ ...editForm, phone: e.target.value })
                            }
                            placeholder="Enter your phone"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Preferred Locations</Label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {locations.map((location) => (
                            <label
                              key={location}
                              className="flex items-center gap-2 cursor-pointer text-sm"
                            >
                              <Checkbox
                                checked={editForm.preferred_locations.includes(location)}
                                onCheckedChange={() => handleLocationToggle(location)}
                              />
                              <span className="text-muted-foreground">{location}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="budget_min">Minimum Budget</Label>
                          <Input
                            id="budget_min"
                            type="number"
                            value={editForm.budget_min}
                            onChange={(e) =>
                              setEditForm({ ...editForm, budget_min: e.target.value })
                            }
                            placeholder="$0"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="budget_max">Maximum Budget</Label>
                          <Input
                            id="budget_max"
                            type="number"
                            value={editForm.budget_max}
                            onChange={(e) =>
                              setEditForm({ ...editForm, budget_max: e.target.value })
                            }
                            placeholder="$10,000"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Full Name</p>
                          <p className="text-foreground">
                            {profile?.full_name || "Not set"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="text-foreground truncate">{user?.email}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="text-foreground">
                            {profile?.phone || "Not set"}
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
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Preferred Locations
                        </p>
                        {profile?.preferred_locations && profile.preferred_locations.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {profile.preferred_locations.map((location) => (
                              <span
                                key={location}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-full text-sm"
                              >
                                <MapPin size={12} />
                                {location}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-foreground">Not set</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />

      {paymentRequest && (
        <PaymentDialog
          open={paymentOpen}
          onOpenChange={setPaymentOpen}
          apartmentTitle={paymentRequest.apartment.title}
          amount={paymentRequest.apartment.price_monthly}
          onPaymentComplete={() => {
            setViewingRequests((prev) =>
              prev.map((r) =>
                r.id === paymentRequest.id ? { ...r, status: "completed" } : r
              )
            );
            setPaymentRequest(null);
            toast({
              title: "Payment confirmed",
              description: "Your reservation is now complete!",
            });
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
