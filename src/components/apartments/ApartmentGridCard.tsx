import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Maximize2, Users, ArrowUpRight } from "lucide-react";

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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <Link to={`/apartments/${apartment.slug}`} className="group block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden mb-6">
          <img
            src={image}
            alt={apartment.title}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />

          {/* View button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            className="absolute top-6 right-6 w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <ArrowUpRight size={18} className="text-foreground" />
          </motion.div>

          {/* Price badge */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="backdrop-blur-xl bg-background/80 px-5 py-3 flex items-center justify-between">
              <span className="text-xs uppercase tracking-luxury text-muted-foreground">
                From
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-xl font-light text-foreground">
                  {formatPrice(apartment.price_monthly)}
                </span>
                <span className="text-xs text-muted-foreground">/night</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <h3 className="font-serif text-2xl font-light text-foreground group-hover:text-accent transition-colors duration-300">
            {apartment.title}
          </h3>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-accent" />
              <span>{apartment.bedrooms === 0 ? "Studio" : `${apartment.bedrooms} Guests`}</span>
            </div>
            {apartment.size_sqft && (
              <div className="flex items-center gap-2">
                <Maximize2 size={14} className="text-accent" />
                <span>{apartment.size_sqft.toLocaleString()} sq ft</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default ApartmentGridCard;
