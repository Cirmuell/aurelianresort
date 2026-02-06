import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ApartmentGridCard from "@/components/apartments/ApartmentGridCard";
import { supabase } from "@/integrations/supabase/client";
import { SlidersHorizontal, Grid3X3, LayoutList } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Room {
  id: string;
  title: string;
  slug: string;
  location: string;
  bedrooms: number;
  size_sqft: number | null;
  price_monthly: number;
  images: string[] | null;
  amenities: string[] | null;
}

const Apartments = () => {
  const [searchParams] = useSearchParams();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    const fetchRooms = async () => {
      const { data, error } = await supabase
        .from("apartments")
        .select("id, title, slug, location, bedrooms, size_sqft, price_monthly, images, amenities")
        .eq("available", true)
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching rooms:", error);
      } else {
        setRooms(data || []);
      }
      setLoading(false);
    };

    fetchRooms();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16 lg:mb-24"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-px bg-accent" />
              <span className="text-xs uppercase tracking-luxury text-accent">
                Accommodations
              </span>
              <div className="w-16 h-px bg-accent" />
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6">
              Rooms & Suites
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
              Each of our sanctuaries is thoughtfully designed to offer the perfect blend
              of luxury, comfort, and breathtaking ocean views.
            </p>
          </motion.div>

          {/* Filters Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 pb-6 border-b border-border"
          >
            <p className="text-muted-foreground font-light">
              Showing <span className="text-foreground">{rooms.length}</span> {rooms.length === 1 ? 'room' : 'rooms'}
            </p>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="gap-2 text-xs uppercase tracking-wide">
                <SlidersHorizontal size={14} />
                Filters
              </Button>
              
              <div className="flex border border-border">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <Grid3X3 size={16} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 transition-colors ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <LayoutList size={16} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] bg-muted animate-pulse"
                />
              ))}
            </div>
          ) : rooms.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="font-serif text-2xl text-foreground mb-4">
                No rooms available at the moment
              </p>
              <p className="text-muted-foreground font-light">
                Please check back soon or contact our concierge for assistance.
              </p>
            </motion.div>
          ) : (
            <div className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {rooms.map((room, index) => (
                <ApartmentGridCard
                  key={room.id}
                  apartment={room}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Apartments;
