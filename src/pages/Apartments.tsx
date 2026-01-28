import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar, { type SearchFiltersState } from "@/components/search/SearchBar";
import ApartmentGridCard from "@/components/apartments/ApartmentGridCard";
import { supabase } from "@/integrations/supabase/client";

interface Apartment {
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
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [filteredApartments, setFilteredApartments] = useState<Apartment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApartments = async () => {
      const { data, error } = await supabase
        .from("apartments")
        .select("id, title, slug, location, bedrooms, size_sqft, price_monthly, images, amenities")
        .eq("available", true)
        .order("featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching apartments:", error);
      } else {
        setApartments(data || []);
        setFilteredApartments(data || []);
      }
      setLoading(false);
    };

    fetchApartments();
  }, []);

  const handleSearch = (filters: SearchFiltersState) => {
    let results = [...apartments];

    // Filter by search query
    if (filters.query) {
      const query = filters.query.toLowerCase();
      results = results.filter(
        (apt) =>
          apt.title.toLowerCase().includes(query) ||
          apt.location.toLowerCase().includes(query)
      );
    }

    // Filter by location
    if (filters.location) {
      results = results.filter((apt) =>
        apt.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Filter by price range
    results = results.filter(
      (apt) =>
        apt.price_monthly >= filters.minPrice &&
        apt.price_monthly <= filters.maxPrice
    );

    // Filter by bedrooms
    if (filters.bedrooms.length > 0) {
      results = results.filter((apt) => {
        if (filters.bedrooms.includes(3)) {
          return filters.bedrooms.includes(apt.bedrooms) || apt.bedrooms >= 3;
        }
        return filters.bedrooms.includes(apt.bedrooms);
      });
    }

    // Filter by amenities
    if (filters.amenities.length > 0) {
      results = results.filter((apt) =>
        filters.amenities.every((amenity) =>
          apt.amenities?.includes(amenity)
        )
      );
    }

    setFilteredApartments(results);
  };

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 lg:mb-12"
          >
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Browse Apartments
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore our curated collection of premium apartments across the city's
              most desirable neighborhoods.
            </p>
          </motion.div>

          {/* Search Bar */}
          <div className="mb-8 lg:mb-12">
            <SearchBar
              onSearch={handleSearch}
              initialFilters={{
                query: searchParams.get("q") || "",
                location: searchParams.get("location") || "",
              }}
            />
          </div>

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[4/5] bg-muted rounded-2xl animate-pulse"
                />
              ))}
            </div>
          ) : filteredApartments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-xl text-muted-foreground mb-4">
                No apartments found matching your criteria.
              </p>
              <p className="text-muted-foreground">
                Try adjusting your filters or search terms.
              </p>
            </motion.div>
          ) : (
            <>
              <p className="text-muted-foreground mb-6">
                Showing {filteredApartments.length} apartment
                {filteredApartments.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredApartments.map((apartment, index) => (
                  <ApartmentGridCard
                    key={apartment.id}
                    apartment={apartment}
                    index={index}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Apartments;
