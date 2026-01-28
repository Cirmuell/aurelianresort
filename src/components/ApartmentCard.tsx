import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Maximize2, Bed } from "lucide-react";

interface ApartmentCardProps {
  image: string;
  title: string;
  location: string;
  bedrooms: number;
  size: string;
  price: string;
  index: number;
  slug?: string;
}

const ApartmentCard = ({
  image,
  title,
  location,
  bedrooms,
  size,
  price,
  index,
  slug,
}: ApartmentCardProps) => {
  const CardWrapper = slug ? Link : "div";
  const cardProps = slug ? { to: `/apartments/${slug}` } : {};

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="group cursor-pointer"
    >
      <CardWrapper {...(cardProps as any)} className="block">
        {/* Image Container */}
        <div className="image-zoom relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl mb-4 lg:mb-6 overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-foreground/10 flex items-center justify-center"
          >
            <span className="px-6 py-3 bg-background text-foreground font-medium rounded-full text-sm">
              View Details
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="space-y-2 lg:space-y-3">
          {/* Location */}
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin size={14} />
            <span className="text-sm">{location}</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground group-hover:text-accent transition-colors">
            {title}
          </h3>

          {/* Features */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Bed size={14} />
              <span>{bedrooms === 0 ? "Studio" : `${bedrooms} Bed`}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 size={14} />
              <span>{size}</span>
            </div>
          </div>

          {/* Price */}
          <p className="text-lg font-medium text-foreground pt-1">
            {price}<span className="text-sm text-muted-foreground font-normal">/month</span>
          </p>
        </div>
      </CardWrapper>
    </motion.article>
  );
};

export default ApartmentCard;
