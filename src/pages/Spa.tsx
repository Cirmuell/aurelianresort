import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Sparkles, Leaf, Droplets, Heart, Clock, Star } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import spaImage from "@/assets/amenities/spa.jpg";

const Spa = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to booking form on page load if hash present
  useEffect(() => {
    if (location.hash === "#book" || location.search.includes("book")) {
      setTimeout(() => {
        bookingRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const treatments = [
    {
      category: "Signature Treatments",
      items: [
        { name: "Aurelian Journey", duration: "180 min", price: "$450", description: "Our ultimate wellness experience combining ancient healing traditions with modern techniques." },
        { name: "Ocean Renewal Ritual", duration: "120 min", price: "$320", description: "Marine-based treatment harnessing the healing power of the sea." },
        { name: "Maldivian Massage", duration: "90 min", price: "$220", description: "Traditional massage using coconut oil and island botanicals." },
      ],
    },
    {
      category: "Facial Treatments",
      items: [
        { name: "Diamond Radiance Facial", duration: "90 min", price: "$280", description: "Luxurious anti-aging facial with diamond-infused serums." },
        { name: "Hydrating Ocean Facial", duration: "60 min", price: "$180", description: "Deep hydration using marine collagen and algae extracts." },
        { name: "Gentleman's Facial", duration: "60 min", price: "$160", description: "Tailored skincare for men's specific needs." },
      ],
    },
    {
      category: "Body Treatments",
      items: [
        { name: "Full Body Exfoliation", duration: "45 min", price: "$120", description: "Gentle exfoliation leaving skin silky smooth." },
        { name: "Detox Body Wrap", duration: "75 min", price: "$180", description: "Purifying treatment to eliminate toxins." },
        { name: "After-Sun Recovery", duration: "60 min", price: "$140", description: "Soothing treatment for sun-exposed skin." },
      ],
    },
  ];

  const features = [
    { icon: Sparkles, title: "12 Treatment Suites", description: "Private sanctuaries for relaxation" },
    { icon: Leaf, title: "Organic Products", description: "Sustainably sourced ingredients" },
    { icon: Droplets, title: "Hydrotherapy Pool", description: "Heated mineral water therapy" },
    { icon: Heart, title: "Wellness Programs", description: "Personalized retreat packages" },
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
              src={spaImage}
              alt="Serenity Spa"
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
                Wellness Sanctuary
              </span>
              <div className="w-16 h-px bg-accent" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-primary-foreground mb-6"
            >
              Serenity Spa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-primary-foreground/70 text-lg max-w-2xl font-light"
            >
              Discover inner peace through holistic treatments inspired by
              ancient wellness traditions from around the world.
            </motion.p>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center border border-accent/30">
                    <feature.icon size={22} className="text-accent" />
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-light text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Treatments Menu */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4"
              >
                Treatment Menu
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground max-w-xl mx-auto"
              >
                Curated experiences for mind, body, and soul
              </motion.p>
            </div>

            <div className="space-y-16">
              {treatments.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: categoryIndex * 0.1 }}
                >
                  <h3 className="font-serif text-2xl font-light text-foreground mb-8 text-center">
                    {category.category}
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.items.map((treatment, index) => (
                      <motion.div
                        key={treatment.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-card border border-border p-6 hover:shadow-lg transition-shadow group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="font-serif text-lg font-light text-foreground">
                            {treatment.name}
                          </h4>
                          <span className="text-accent font-medium">
                            {treatment.price}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm font-light mb-4">
                          {treatment.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-muted-foreground text-xs">
                            <Clock size={12} className="text-accent" />
                            <span>{treatment.duration}</span>
                          </div>
                          <button 
                            onClick={scrollToBooking}
                            className="text-xs uppercase tracking-luxury text-accent hover:text-accent/80 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                          >
                            Book Now →
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Wellness Packages CTA */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-2 mb-6"
              >
                <Star size={16} className="text-accent" />
                <span className="text-xs uppercase tracking-luxury text-primary-foreground/70">
                  Exclusive Offer
                </span>
                <Star size={16} className="text-accent" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6"
              >
                Wellness Retreats
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-primary-foreground/70 mb-8 font-light"
              >
                Immersive multi-day programs designed to restore balance and rejuvenate
                your entire being. Includes accommodation, treatments, nutrition,
                and wellness activities.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button 
                  onClick={scrollToBooking}
                  className="px-10 py-4 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-luxury hover:bg-accent/90 transition-colors cursor-pointer"
                >
                  View Retreat Packages
                </button>
                <button 
                  onClick={scrollToBooking}
                  className="px-10 py-4 border border-primary-foreground/30 text-primary-foreground text-xs font-medium uppercase tracking-luxury hover:bg-primary-foreground/10 transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Operating Hours */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="font-serif text-2xl font-light text-foreground mb-6">
                Spa Hours
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p>Daily: 8:00 AM - 9:00 PM</p>
                <p>Fitness Center: 6:00 AM - 10:00 PM</p>
                <p className="text-sm mt-4">
                  Advance booking recommended. Please arrive 30 minutes before your treatment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <div ref={bookingRef}>
          <Contact formType="spa_booking" title="Book Your Treatment" />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Spa;
