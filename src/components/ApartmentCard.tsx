import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Maximize2, Bed, ArrowUpRight } from "lucide-react";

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
      className="group"
    >
      <CardWrapper {...(cardProps as any)} className="block">
        {/* Image Container */}
        <div className="relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl mb-5 overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />

          {/* Price & CTA Overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-5">
            {/* Top - Arrow */}
            <div className="self-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
              >
                <ArrowUpRight size={18} className="text-foreground" />
              </motion.div>
            </div>

            {/* Bottom - Info */}
            <div className="text-white">
              <div className="flex items-center gap-1.5 mb-2">
                <MapPin size={14} className="opacity-80" />
                <span className="text-sm opacity-90">{location}</span>
              </div>
              <h3 className="font-serif text-xl lg:text-2xl font-medium mb-3">
                {title}
              </h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm opacity-80">
                  <div className="flex items-center gap-1">
                    <Bed size={14} />
                    <span>{bedrooms === 0 ? "Studio" : `${bedrooms} Bed`}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Maximize2 size={14} />
                    <span>{size}</span>
                  </div>
                </div>
                <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                  <span className="font-semibold">{price}</span>
                  <span className="text-sm opacity-80">/mo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardWrapper>
    </motion.article>
  );
};

export default ApartmentCard;
