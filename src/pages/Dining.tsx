import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Clock, Utensils, Wine, Leaf } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import restaurantImage from "@/assets/amenities/restaurant.jpg";

const Dining = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const reservationRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to reservation form on page load
  useEffect(() => {
    if (location.hash === "#reserve" || location.search.includes("reserve")) {
      setTimeout(() => {
        reservationRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  const scrollToReservation = () => {
    reservationRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const restaurants = [
    {
      name: "The Azure Restaurant",
      cuisine: "Contemporary Mediterranean",
      description: "Our signature dining experience featuring locally-sourced ingredients and ocean-fresh seafood, prepared by our Michelin-starred culinary team.",
      hours: "7:00 AM - 11:00 PM",
      dress: "Smart Casual",
      highlights: ["Ocean View Terrace", "Private Dining Room", "Chef's Table Experience"],
    },
    {
      name: "Sakura Lounge",
      cuisine: "Japanese Omakase",
      description: "An intimate omakase experience with premium Japanese ingredients flown in daily. Limited to 12 guests per evening.",
      hours: "6:00 PM - 10:00 PM",
      dress: "Smart Elegant",
      highlights: ["Sake Pairing", "Live Sushi Counter", "Private Tatami Room"],
    },
    {
      name: "The Sunset Bar",
      cuisine: "Cocktails & Light Bites",
      description: "Craft cocktails and light fare served against the backdrop of spectacular Indian Ocean sunsets.",
      hours: "4:00 PM - 1:00 AM",
      dress: "Resort Casual",
      highlights: ["Signature Cocktails", "Live Music", "Beachfront Seating"],
    },
  ];

  const features = [
    { icon: Utensils, title: "5 Restaurants", description: "World-class dining venues" },
    { icon: Wine, title: "3,000+ Wines", description: "Award-winning cellar" },
    { icon: Leaf, title: "Farm to Table", description: "Organic & sustainable" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={restaurantImage}
              alt="Fine dining restaurant"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/80" />
          </div>

          <div className="relative z-10 h-full flex flex-col justify-center items-center text-center container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-16 h-px bg-accent" />
              <span className="text-xs uppercase tracking-luxury text-primary-foreground/70">
                Culinary Excellence
              </span>
              <div className="w-16 h-px bg-accent" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-primary-foreground mb-6"
            >
              Dining & Cuisine
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-primary-foreground/70 text-lg max-w-2xl font-light"
            >
              A culinary journey through five distinctive restaurants,
              each offering a unique gastronomic experience.
            </motion.p>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center border border-accent/30">
                    <feature.icon size={24} className="text-accent" />
                  </div>
                  <h3 className="font-serif text-xl font-light text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Restaurants */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4"
              >
                Our Restaurants
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground max-w-xl mx-auto"
              >
                Each venue offers a distinct atmosphere and culinary philosophy
              </motion.p>
            </div>

            <div className="space-y-12">
              {restaurants.map((restaurant, index) => (
                <motion.div
                  key={restaurant.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border p-6 lg:p-8"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-luxury text-accent mb-2">
                        {restaurant.cuisine}
                      </p>
                      <h3 className="font-serif text-2xl lg:text-3xl font-light text-foreground mb-4">
                        {restaurant.name}
                      </h3>
                      <p className="text-muted-foreground font-light leading-relaxed mb-6">
                        {restaurant.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-3">
                        {restaurant.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 bg-secondary text-foreground text-xs rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:w-64 space-y-4 lg:text-right">
                      <div className="flex items-center gap-2 lg:justify-end text-muted-foreground">
                        <Clock size={14} className="text-accent" />
                        <span className="text-sm">{restaurant.hours}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Dress Code: {restaurant.dress}
                      </p>
                      <button 
                        onClick={scrollToReservation}
                        className="text-xs uppercase tracking-luxury text-accent hover:text-accent/80 transition-colors cursor-pointer"
                      >
                        Reserve a Table →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Private Dining CTA */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6"
            >
              Private Dining
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-primary-foreground/70 max-w-xl mx-auto mb-8 font-light"
            >
              Create unforgettable moments with bespoke private dining experiences
              tailored to your preferences.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToReservation}
              className="px-10 py-4 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-luxury hover:bg-accent/90 transition-colors cursor-pointer"
            >
              Inquire Now
            </motion.button>
          </div>
        </section>

        {/* Reservation Form */}
        <div ref={reservationRef}>
          <Contact formType="dining_reservation" title="Reserve a Table" />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dining;
