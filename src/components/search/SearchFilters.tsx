import { motion } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SearchFiltersState } from "./SearchBar";

interface SearchFiltersProps {
  filters: SearchFiltersState;
  onChange: (filters: SearchFiltersState) => void;
  onClear: () => void;
}

const locations = [
  "All Locations",
  "Manhattan",
  "Brooklyn",
  "SoHo",
  "Williamsburg",
  "Chelsea",
  "East Village",
  "Brooklyn Heights",
];

const amenitiesList = [
  "Doorman",
  "Gym",
  "Rooftop Access",
  "In-Unit Laundry",
  "Pet Friendly",
  "Concierge",
  "Parking",
  "Pool",
  "Storage",
];

const bedroomOptions = [
  { label: "Studio", value: 0 },
  { label: "1 Bed", value: 1 },
  { label: "2 Beds", value: 2 },
  { label: "3+ Beds", value: 3 },
];

const SearchFilters = ({ filters, onChange, onClear }: SearchFiltersProps) => {
  const handleBedroomToggle = (value: number) => {
    const newBedrooms = filters.bedrooms.includes(value)
      ? filters.bedrooms.filter((b) => b !== value)
      : [...filters.bedrooms, value];
    onChange({ ...filters, bedrooms: newBedrooms });
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onChange({ ...filters, amenities: newAmenities });
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-medium text-foreground">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="text-muted-foreground hover:text-foreground"
        >
          <X size={16} className="mr-1" />
          Clear all
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Location */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Location</Label>
          <Select
            value={filters.location || "All Locations"}
            onValueChange={(value) =>
              onChange({
                ...filters,
                location: value === "All Locations" ? "" : value,
              })
            }
          >
            <SelectTrigger className="w-full">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-muted-foreground" />
                <SelectValue placeholder="Select location" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Price Range: {formatPrice(filters.minPrice)} - {formatPrice(filters.maxPrice)}
          </Label>
          <div className="pt-2">
            <Slider
              value={[filters.minPrice, filters.maxPrice]}
              onValueChange={([min, max]) =>
                onChange({ ...filters, minPrice: min, maxPrice: max })
              }
              min={0}
              max={10000}
              step={100}
              className="w-full"
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Bedrooms</Label>
          <div className="flex flex-wrap gap-2">
            {bedroomOptions.map(({ label, value }) => (
              <Button
                key={value}
                variant={filters.bedrooms.includes(value) ? "default" : "outline"}
                size="sm"
                onClick={() => handleBedroomToggle(value)}
                className="rounded-full"
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Amenities</Label>
          <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
            {amenitiesList.map((amenity) => (
              <label
                key={amenity}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <Checkbox
                  checked={filters.amenities.includes(amenity)}
                  onCheckedChange={() => handleAmenityToggle(amenity)}
                />
                <span className="text-muted-foreground">{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchFilters;
