import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Utensils, Dumbbell, Waves, Sparkles, Car, Wifi } from "lucide-react";

// Import images
import restaurantImage from "@/assets/amenities/restaurant.jpg";
import spaImage from "@/assets/amenities/spa.jpg";

const Amenities = () => {
  const amenities = [
    {
      icon: Utensils,
      title: "Fine Dining",
      description: "Five distinctive restaurants featuring Michelin-starred cuisine",
    },
    {
      icon: Sparkles,
      title: "Spa & Wellness",
      description: "Holistic treatments inspired by ancient traditions",
    },
    {
      icon: Waves,
      title: "Infinity Pools",
      description: "Three oceanfront pools with panoramic views",
    },
    {
      icon: Dumbbell,
      title: "Fitness Center",
      description: "State-of-the-art equipment with personal trainers",
    },
    {
      icon: Car,
      title: "Valet Service",
      description: "Complimentary valet parking and airport transfers",
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Complimentary throughout the entire resort",
    },
  ];

  return (
    <section id="dining" className="py-24 lg:py-40 bg-background overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-16 h-px bg-accent" />
            <span className="text-xs uppercase tracking-luxury text-accent">
              Resort Facilities
            </span>
            <div className="w-16 h-px bg-accent" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6"
          >
            Amenities & Services
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto font-light"
          >
            Discover our world-class facilities designed for your ultimate comfort and relaxation.
          </motion.p>
        </div>

        {/* Featured Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16 lg:mb-24">
          <Link to="/dining">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] overflow-hidden group cursor-pointer"
            >
              <img
                src={restaurantImage}
                alt="Fine dining restaurant"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="text-xs uppercase tracking-luxury text-primary-foreground/70 mb-2">
                  Culinary Excellence
                </p>
                <h3 className="font-serif text-3xl font-light text-primary-foreground">
                  The Azure Restaurant
                </h3>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/20">
                <span className="text-xs uppercase tracking-luxury text-primary-foreground bg-accent px-4 py-2">
                  Explore Dining →
                </span>
              </div>
            </motion.div>
          </Link>

          <Link to="/spa">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/3] overflow-hidden group cursor-pointer"
            >
              <img
                src={spaImage}
                alt="Spa and wellness"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="text-xs uppercase tracking-luxury text-primary-foreground/70 mb-2">
                  Wellness Sanctuary
                </p>
                <h3 className="font-serif text-3xl font-light text-primary-foreground">
                  Serenity Spa
                </h3>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/20">
                <span className="text-xs uppercase tracking-luxury text-primary-foreground bg-accent px-4 py-2">
                  Explore Spa →
                </span>
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-border group-hover:border-accent group-hover:bg-accent/5 transition-all duration-300">
                <amenity.icon size={24} className="text-accent" />
              </div>
              <h3 className="font-medium text-foreground mb-2 text-sm">
                {amenity.title}
              </h3>
              <p className="text-xs text-muted-foreground font-light leading-relaxed">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
