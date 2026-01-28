import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ApartmentCard from "./ApartmentCard";

interface Apartment {
  image: string;
  title: string;
  location: string;
  bedrooms: number;
  size: string;
  price: string;
  slug?: string;
}

interface FeaturedApartmentsProps {
  apartments: Apartment[];
}

const FeaturedApartments = ({ apartments }: FeaturedApartmentsProps) => {
  return (
    <section id="apartments" className="py-16 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium tracking-wider uppercase text-accent mb-3"
          >
            Featured Spaces
          </motion.p>
          
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground max-w-xl text-balance"
            >
              Handpicked apartments for discerning tastes
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                to="/apartments"
                className="link-underline text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                View All Listings
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Apartments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {apartments.map((apartment, index) => (
            <ApartmentCard
              key={apartment.title}
              {...apartment}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedApartments;
