import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedApartments from "@/components/FeaturedApartments";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SearchBar, { type SearchFiltersState } from "@/components/search/SearchBar";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

// Images
import aboutImage from "@/assets/about-apartment.jpg";

interface Apartment {
  id: string;
  title: string;
  slug: string;
  location: string;
  bedrooms: number;
  size_sqft: number | null;
  price_monthly: number;
  images: string[] | null;
}

const Index = () => {
  const navigate = useNavigate();
  const [featuredApartments, setFeaturedApartments] = useState<Apartment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedApartments = async () => {
      const { data, error } = await supabase
        .from("apartments")
        .select("id, title, slug, location, bedrooms, size_sqft, price_monthly, images")
        .eq("featured", true)
        .eq("available", true)
        .limit(3);

      if (error) {
        console.error("Error fetching apartments:", error);
      } else {
        setFeaturedApartments(data || []);
      }
      setLoading(false);
    };

    fetchFeaturedApartments();
  }, []);

  const handleSearch = (filters: SearchFiltersState) => {
    const params = new URLSearchParams();
    if (filters.query) params.set("q", filters.query);
    if (filters.location) params.set("location", filters.location);
    navigate(`/apartments?${params.toString()}`);
  };

  // Transform data for FeaturedApartments component
  const apartmentsForDisplay = featuredApartments.map((apt) => ({
    image: apt.images?.[0] || "/placeholder.svg",
    title: apt.title,
    location: apt.location,
    bedrooms: apt.bedrooms,
    size: apt.size_sqft ? `${apt.size_sqft.toLocaleString()} sq ft` : "N/A",
    price: new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(apt.price_monthly),
    slug: apt.slug,
  }));

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        
        {/* Search Section */}
        <section className="py-12 lg:py-20 bg-background relative z-30">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-8">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-foreground mb-3">
                  Find Your Perfect Home
                </h2>
                <p className="text-muted-foreground">
                  Search through our curated collection of premium apartments
                </p>
              </div>
              <SearchBar onSearch={handleSearch} />
            </motion.div>
          </div>
        </section>

        {loading ? (
          <section className="py-16 lg:py-32 bg-background">
            <div className="container mx-auto px-4 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-[4/5] bg-muted rounded-2xl animate-pulse" />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <FeaturedApartments apartments={apartmentsForDisplay} />
        )}
        
        <Testimonials />
        <About aboutImage={aboutImage} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
