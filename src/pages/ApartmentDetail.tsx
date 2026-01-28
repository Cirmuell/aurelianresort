import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/apartments/BookingForm";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Apartment {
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
  const [apartment, setApartment] = useState<Apartment | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchApartment = async () => {
      const { data, error } = await supabase
        .from("apartments")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) {
        console.error("Error fetching apartment:", error);
        navigate("/apartments");
        return;
      }

      if (!data) {
        navigate("/apartments");
        return;
      }

      setApartment(data);
      setLoading(false);
    };

    fetchApartment();
  }, [slug, navigate]);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);

      if (session?.user && apartment) {
        const { data } = await supabase
          .from("favorites")
          .select("id")
          .eq("user_id", session.user.id)
          .eq("apartment_id", apartment.id)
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
  }, [apartment]);

  const toggleFavorite = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save apartments to your favorites.",
      });
      navigate("/auth");
      return;
    }

    if (!apartment) return;

    if (isFavorite) {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("apartment_id", apartment.id);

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
        description: `${apartment.title} has been removed from your favorites.`,
      });
    } else {
      const { error } = await supabase.from("favorites").insert({
        user_id: user.id,
        apartment_id: apartment.id,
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
        description: `${apartment.title} has been saved to your favorites.`,
      });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: apartment?.title,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied",
        description: "Apartment link copied to clipboard.",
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
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="animate-pulse space-y-8">
              <div className="aspect-[16/9] bg-muted rounded-2xl" />
              <div className="h-8 bg-muted rounded w-1/2" />
              <div className="h-4 bg-muted rounded w-1/3" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!apartment) return null;

  const images = apartment.images?.length
    ? apartment.images
    : ["/placeholder.svg"];

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate("/apartments")}
            className="mb-6 -ml-2"
          >
            <ChevronLeft size={20} className="mr-1" />
            Back to Apartments
          </Button>

          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden mb-8"
          >
            <img
              src={images[currentImageIndex]}
              alt={apartment.title}
              className="w-full h-full object-cover"
            />

            {/* Image Navigation */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === 0 ? images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === images.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        i === currentImageIndex
                          ? "bg-background w-6"
                          : "bg-background/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="secondary"
                size="icon"
                onClick={toggleFavorite}
                className="rounded-full bg-background/80 hover:bg-background"
              >
                <Heart
                  size={20}
                  className={isFavorite ? "fill-destructive text-destructive" : ""}
                />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={handleShare}
                className="rounded-full bg-background/80 hover:bg-background"
              >
                <Share2 size={20} />
              </Button>
            </div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <MapPin size={16} />
                  <span>{apartment.location}</span>
                </div>
                <h1 className="font-serif text-3xl lg:text-4xl font-medium text-foreground mb-4">
                  {apartment.title}
                </h1>
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Bed size={18} />
                    <span>
                      {apartment.bedrooms === 0
                        ? "Studio"
                        : `${apartment.bedrooms} Bedroom${
                            apartment.bedrooms > 1 ? "s" : ""
                          }`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath size={18} />
                    <span>
                      {apartment.bathrooms} Bathroom
                      {apartment.bathrooms > 1 ? "s" : ""}
                    </span>
                  </div>
                  {apartment.size_sqft && (
                    <div className="flex items-center gap-2">
                      <Maximize2 size={18} />
                      <span>{apartment.size_sqft.toLocaleString()} sq ft</span>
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
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  About This Apartment
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {apartment.description ||
                    "Experience luxury living in this beautifully designed apartment. Perfect for those seeking a modern, comfortable home in one of the city's most desirable neighborhoods."}
                </p>
              </motion.div>

              {/* Amenities */}
              {apartment.amenities && apartment.amenities.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                    Amenities
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {apartment.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 text-muted-foreground"
                      >
                        <Check size={16} className="text-accent" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Neighborhood */}
              {apartment.neighborhood && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                    The Neighborhood
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Located in {apartment.neighborhood}, this apartment offers easy
                    access to restaurants, shops, parks, and public transportation.
                    The neighborhood is known for its vibrant community and excellent
                    walkability.
                  </p>
                  {apartment.address && (
                    <p className="text-sm text-muted-foreground mt-4">
                      <MapPin size={14} className="inline mr-1" />
                      {apartment.address}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Floor Plan */}
              {apartment.floor_plan_url && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                    Floor Plan
                  </h2>
                  <div className="rounded-xl overflow-hidden border border-border">
                    <img
                      src={apartment.floor_plan_url}
                      alt="Floor plan"
                      className="w-full"
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar - Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:sticky lg:top-24 h-fit"
            >
              <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                <div className="mb-6">
                  <p className="text-3xl font-medium text-foreground">
                    {formatPrice(apartment.price_monthly)}
                    <span className="text-base font-normal text-muted-foreground">
                      /month
                    </span>
                  </p>
                </div>

                <BookingForm apartmentId={apartment.id} apartmentTitle={apartment.title} />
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
