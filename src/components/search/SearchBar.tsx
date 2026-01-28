import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SearchFilters from "./SearchFilters";

export interface SearchFiltersState {
  query: string;
  location: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: number[];
  amenities: string[];
}

interface SearchBarProps {
  onSearch: (filters: SearchFiltersState) => void;
  initialFilters?: Partial<SearchFiltersState>;
}

const defaultFilters: SearchFiltersState = {
  query: "",
  location: "",
  minPrice: 0,
  maxPrice: 10000,
  bedrooms: [],
  amenities: [],
};

const SearchBar = ({ onSearch, initialFilters }: SearchBarProps) => {
  const [filters, setFilters] = useState<SearchFiltersState>({
    ...defaultFilters,
    ...initialFilters,
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    onSearch(defaultFilters);
  };

  const activeFiltersCount = [
    filters.location,
    filters.minPrice > 0,
    filters.maxPrice < 10000,
    filters.bedrooms.length > 0,
    filters.amenities.length > 0,
  ].filter(Boolean).length;

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {/* Main Search Bar */}
        <div className="flex items-center gap-3 p-2 bg-card border border-border rounded-2xl shadow-lg">
          <div className="flex-1 flex items-center gap-3 px-4">
            <Search size={20} className="text-muted-foreground flex-shrink-0" />
            <Input
              type="text"
              placeholder="Search apartments by name, location..."
              value={filters.query}
              onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              onKeyDown={handleKeyDown}
              className="border-0 bg-transparent focus-visible:ring-0 text-base placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="relative"
            >
              <SlidersHorizontal size={20} />
              {activeFiltersCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>

            <Button onClick={handleSearch} className="rounded-xl px-6">
              Search
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        <motion.div
          initial={false}
          animate={{
            height: showFilters ? "auto" : 0,
            opacity: showFilters ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="pt-4">
            <SearchFilters
              filters={filters}
              onChange={setFilters}
              onClear={clearFilters}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SearchBar;
