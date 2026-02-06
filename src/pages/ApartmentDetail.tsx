import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Bath,
  Maximize2,
  Heart,
  Share2,
  ChevronLeft,
  Check,
  Wifi,
  Car,
  Utensils,
  Waves,
} from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/apartments/BookingForm";
import ImageGallery from "@/components/apartments/ImageGallery";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Room {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  location: string;
  address: string | null;
  neighborhood: string | null;
  bedrooms: number;
  bathrooms: number;
  size_sqft: number | null;
  price_monthly: number;
  amenities: string[] | null;
  images: string[] | null;
  floor_plan_url: string | null;
}

const ApartmentDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchRoom = async () => {
      const { data, error } = await supabase
        .from("apartments")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) {
        console.error("Error fetching room:", error);
        navigate("/apartments");
        return;
      }

      if (!data) {
        navigate("/apartments");
        return;
      }

      setRoom(data);
      setLoading(false);
    };

    fetchRoom();
  }, [slug, navigate]);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);

      if (session?.user && room) {
        const { data } = await supabase
          .from("favorites")
          .select("id")
          .eq("user_id", session.user.id)
          .eq("apartment_id", room.id)
          .maybeSingle();

        setIsFavorite(!!data);
      }
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => subscription.unsubscribe();
  }, [room]);

  const toggleFavorite = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save rooms to your favorites.",
      });
      navigate("/auth");
      return;
    }

    if (!room) return;

    if (isFavorite) {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("apartment_id", room.id);

      if (error) {
        toast({
          title: "Error",
          description: "Failed to remove from favorites.",
          variant: "destructive",
        });
        return;
      }

      setIsFavorite(false);
      toast({
        title: "Removed from favorites",
        description: `${room.title} has been removed from your favorites.`,
      });
    } else {
      const { error } = await supabase.from("favorites").insert({
        user_id: user.id,
        apartment_id: room.id,
      });

      if (error) {
        toast({
          title: "Error",
          description: "Failed to add to favorites.",
          variant: "destructive",
        });
        return;
      }

      setIsFavorite(true);
      toast({
        title: "Added to favorites",
        description: `${room.title} has been saved to your favorites.`,
      });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: room?.title,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Room link copied to clipboard.",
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

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="animate-pulse space-y-8">
              <div className="aspect-[16/9] bg-muted" />
              <div className="h-8 bg-muted w-1/2" />
              <div className="h-4 bg-muted w-1/3" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!room) return null;

  const images = room.images?.length
    ? room.images
    : ["/placeholder.svg"];

  const defaultAmenities = [
    { icon: Wifi, label: "High-Speed WiFi" },
    { icon: Car, label: "Valet Parking" },
    { icon: Utensils, label: "In-Room Dining" },
    { icon: Waves, label: "Pool Access" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate("/apartments")}
            className="mb-8 -ml-2 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft size={18} className="mr-1" />
            <span className="text-xs uppercase tracking-luxury">Back to Rooms</span>
          </Button>

          {/* Image Gallery */}
          <div className="relative mb-12">
            <ImageGallery images={images} title={room.title} />
            
            {/* Action Buttons */}
            <div className="absolute top-6 right-6 flex gap-3 z-10">
              <Button
                variant="secondary"
                size="icon"
                onClick={toggleFavorite}
                className="w-12 h-12 bg-background/80 backdrop-blur-sm hover:bg-background border-0"
              >
                <Heart
                  size={18}
                  className={isFavorite ? "fill-destructive text-destructive" : ""}
                />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={handleShare}
                className="w-12 h-12 bg-background/80 backdrop-blur-sm hover:bg-background border-0"
              >
                <Share2 size={18} />
              </Button>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-px bg-accent" />
                  <span className="text-xs uppercase tracking-luxury text-accent">
                    {room.location}
                  </span>
                </div>
                
                <h1 className="font-serif text-4xl lg:text-5xl font-light text-foreground mb-6">
                  {room.title}
                </h1>
                
                <div className="flex flex-wrap gap-8 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-accent" />
                    <span className="font-light">
                      {room.bedrooms === 0
                        ? "Studio"
                        : `${room.bedrooms} Guest${room.bedrooms > 1 ? "s" : ""}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath size={18} className="text-accent" />
                    <span className="font-light">
                      {room.bathrooms} Bathroom{room.bathrooms > 1 ? "s" : ""}
                    </span>
                  </div>
                  {room.size_sqft && (
                    <div className="flex items-center gap-2">
                      <Maximize2 size={18} className="text-accent" />
                      <span className="font-light">{room.size_sqft.toLocaleString()} sq ft</span>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="font-serif text-2xl font-light text-foreground mb-4">
                  About This Suite
                </h2>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {room.description ||
                    "Experience the pinnacle of luxury in this exquisitely designed suite. Featuring panoramic ocean views, premium amenities, and our signature attention to detail, this sanctuary offers an unparalleled retreat for the discerning traveler."}
                </p>
              </motion.div>

              {/* Included Amenities */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="font-serif text-2xl font-light text-foreground mb-6">
                  Suite Amenities
                </h2>
                <div className="grid grid-cols-2 gap-6">
                  {defaultAmenities.map((amenity) => (
                    <div
                      key={amenity.label}
                      className="flex items-center gap-4 p-4 border border-border"
                    >
                      <amenity.icon size={20} className="text-accent" />
                      <span className="font-light text-foreground">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Additional Amenities */}
              {room.amenities && room.amenities.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h2 className="font-serif text-2xl font-light text-foreground mb-6">
                    Additional Features
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {room.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-3 text-muted-foreground"
                      >
                        <Check size={16} className="text-accent" />
                        <span className="font-light">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Location */}
              {room.neighborhood && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h2 className="font-serif text-2xl font-light text-foreground mb-4">
                    Location
                  </h2>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    Situated in {room.neighborhood}, this suite offers breathtaking views
                    and easy access to all resort amenities including our private beach,
                    infinity pools, and award-winning restaurants.
                  </p>
                  {room.address && (
                    <p className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                      <MapPin size={14} className="text-accent" />
                      {room.address}
                    </p>
                  )}
                </motion.div>
              )}
            </div>

            {/* Sidebar - Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:sticky lg:top-32 h-fit"
            >
              <div className="bg-card border border-border p-8">
                <div className="text-center mb-8 pb-8 border-b border-border">
                  <p className="text-xs uppercase tracking-luxury text-muted-foreground mb-2">
                    From
                  </p>
                  <p className="font-serif text-4xl font-light text-foreground">
                    {formatPrice(room.price_monthly)}
                  </p>
                  <p className="text-sm text-muted-foreground font-light">per night</p>
                </div>

                <BookingForm apartmentId={room.id} apartmentTitle={room.title} />
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ApartmentDetail;
