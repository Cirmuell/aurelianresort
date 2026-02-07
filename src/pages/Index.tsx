import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedRooms from "@/components/FeaturedRooms";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Amenities from "@/components/Amenities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

interface Room {
  id: string;
  title: string;
  slug: string;
  location: string;
  bedrooms: number;
  size_sqft: number | null;
  price_monthly: number;
  images: string[] | null;
  description: string | null;
}

const Index = () => {
  const navigate = useNavigate();
  const [featuredRooms, setFeaturedRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedRooms = async () => {
      const { data, error } = await supabase
        .from("apartments")
        .select("id, title, slug, location, bedrooms, size_sqft, price_monthly, images, description")
        .eq("featured", true)
        .eq("available", true)
        .limit(3);

      if (error) {
        console.error("Error fetching rooms:", error);
      } else {
        setFeaturedRooms(data || []);
      }
      setLoading(false);
    };

    fetchFeaturedRooms();
  }, []);

  // Transform data for FeaturedRooms component (price_monthly is actually nightly rate)
  const roomsForDisplay = featuredRooms.map((room) => ({
    image: room.images?.[0] || "/placeholder.svg",
    title: room.title,
    location: room.location,
    bedrooms: room.bedrooms,
    size: room.size_sqft ? `${room.size_sqft.toLocaleString()} sq ft` : "N/A",
    price: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(room.price_monthly),
    slug: room.slug,
    description: room.description || "",
  }));

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <About />
        
        {loading ? (
          <section className="py-24 lg:py-40 bg-secondary/30">
            <div className="container mx-auto px-4 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-[3/4] bg-muted animate-pulse" />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <FeaturedRooms rooms={roomsForDisplay} />
        )}
        
        <Amenities />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
