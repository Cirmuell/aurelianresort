import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Maximize2, Bed, ArrowRight } from "lucide-react";

interface ApartmentGridCardProps {
  apartment: {
    id: string;
    title: string;
    slug: string;
    location: string;
    bedrooms: number;
    size_sqft: number | null;
    price_monthly: number;
    images: string[] | null;
  };
  index: number;
}

const ApartmentGridCard = ({ apartment, index }: ApartmentGridCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const image = apartment.images?.[0] || "/placeholder.svg";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <Link to={`/apartments/${apartment.slug}`} className="group block">
        {/* Card Container */}
        <div className="relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-foreground/5 transition-all duration-500">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={image}
              alt={apartment.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            {/* Price Badge */}
            <div className="absolute top-4 left-4 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-full shadow-lg">
              <p className="text-sm font-semibold text-foreground">
                {formatPrice(apartment.price_monthly)}
                <span className="text-xs font-normal text-muted-foreground">/mo</span>
              </p>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Hover CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              <div className="flex items-center justify-between text-white">
                <span className="font-medium">View Details</span>
                <ArrowRight size={20} />
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-5 space-y-3">
            {/* Location */}
            <div className="flex items-center gap-1.5 text-accent">
              <MapPin size={14} />
              <span className="text-sm font-medium">{apartment.location}</span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground group-hover:text-accent transition-colors line-clamp-1">
              {apartment.title}
            </h3>

            {/* Features */}
            <div className="flex items-center gap-4 pt-2 border-t border-border">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Bed size={16} className="text-foreground/50" />
                <span>
                  {apartment.bedrooms === 0 ? "Studio" : `${apartment.bedrooms} Bed`}
                </span>
              </div>
              {apartment.size_sqft && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Maximize2 size={16} className="text-foreground/50" />
                  <span>{apartment.size_sqft.toLocaleString()} sq ft</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default ApartmentGridCard;
