import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Palmtree, Waves, Sun, Anchor } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroHotel from "@/assets/hero-hotel.jpg";

// Experience images
import infinityPoolImage from "@/assets/experiences/infinity-pool.jpg";
import restaurantImage from "@/assets/amenities/restaurant.jpg";
import divingImage from "@/assets/experiences/diving.jpg";
import yogaImage from "@/assets/experiences/yoga.jpg";
import excursionsImage from "@/assets/experiences/excursions.jpg";
import waterSportsImage from "@/assets/experiences/water-sports.jpg";

const Experiences = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Auto-scroll to contact section if hash is present
  useEffect(() => {
    if (location.hash === "#contact") {
      setTimeout(() => {
        const element = document.querySelector("#contact");
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  const experiences = [
    {
      image: infinityPoolImage,
      title: "Infinity Pools",
      description: "Three stunning oceanfront pools including our signature adults-only infinity pool overlooking the Indian Ocean.",
      features: ["Ocean View", "Poolside Service", "Sunset Deck"],
    },
    {
      image: restaurantImage,
      title: "Fine Dining",
      description: "From Michelin-starred cuisine to beachside grills, savor world-class culinary experiences throughout your stay.",
      features: ["5 Restaurants", "Private Dining", "Wine Cellar"],
    },
    {
      image: divingImage,
      title: "Diving & Snorkeling",
      description: "Discover vibrant coral reefs and marine life with our PADI-certified diving center and guided snorkeling excursions.",
      features: ["PADI Certification", "Night Dives", "Marine Biologist Tours"],
    },
    {
      image: yogaImage,
      title: "Sunrise Yoga",
      description: "Begin each day with oceanfront yoga sessions led by experienced instructors on our private beach platform.",
      features: ["Daily Classes", "Private Sessions", "Meditation"],
    },
    {
      image: excursionsImage,
      title: "Island Excursions",
      description: "Explore the Maldives with curated excursions to nearby islands, sandbanks, and local fishing villages.",
      features: ["Sandbank Picnics", "Sunset Cruises", "Dolphin Watching"],
    },
    {
      image: waterSportsImage,
      title: "Water Sports",
      description: "From paddleboarding to jet skiing, explore the crystal-clear waters with our comprehensive water sports program.",
      features: ["Jet Ski", "Kayaking", "Parasailing"],
    },
  ];

  const highlights = [
    { icon: Palmtree, value: "Private", label: "Island Beach" },
    { icon: Waves, value: "3", label: "Infinity Pools" },
    { icon: Sun, value: "24/7", label: "Activities" },
    { icon: Anchor, value: "15+", label: "Water Sports" },
  ];

  const handleContactClick = () => {
    navigate("/#contact");
    setTimeout(() => {
      const element = document.querySelector("#contact");
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroHotel}
              alt="Resort experiences"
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
                Unforgettable Moments
              </span>
              <div className="w-16 h-px bg-accent" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-primary-foreground mb-6"
            >
              Experiences
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-primary-foreground/70 text-lg max-w-2xl font-light"
            >
              Create lasting memories with our curated collection of activities
              and adventures in paradise.
            </motion.p>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center border border-accent/30">
                    <highlight.icon size={22} className="text-accent" />
                  </div>
                  <p className="font-serif text-2xl sm:text-3xl font-light text-foreground">
                    {highlight.value}
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                    {highlight.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experiences Grid */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4"
              >
                Activities & Adventures
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground max-w-xl mx-auto"
              >
                From relaxation to adventure, discover your perfect island experience
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={experience.image} 
                      alt={experience.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  
                  <div className="p-6 lg:p-8">
                    <h3 className="font-serif text-xl lg:text-2xl font-light text-foreground mb-3">
                      {experience.title}
                    </h3>
                    
                    <p className="text-muted-foreground font-light text-sm leading-relaxed mb-6">
                      {experience.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {experience.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 bg-secondary text-foreground text-xs rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Private Experiences CTA */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6"
            >
              Bespoke Experiences
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-primary-foreground/70 max-w-xl mx-auto mb-8 font-light"
            >
              Let our concierge team craft a personalized experience just for you.
              From private island picnics to underwater dining, we make dreams reality.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContactClick}
              className="px-10 py-4 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-luxury hover:bg-accent/90 transition-colors"
            >
              Contact Concierge
            </motion.button>
          </div>
        </section>

        {/* Kids Club */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center justify-center gap-4 mb-6"
              >
                <div className="w-16 h-px bg-accent" />
                <span className="text-xs uppercase tracking-luxury text-accent">
                  For Families
                </span>
                <div className="w-16 h-px bg-accent" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-serif text-3xl sm:text-4xl font-light text-foreground mb-6"
              >
                Little Explorers Club
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground mb-8 font-light"
              >
                Our supervised kids' program offers engaging activities for children ages 4-12,
                including beach games, arts & crafts, marine education, and more.
                Open daily from 9:00 AM to 6:00 PM.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center gap-4"
              >
                <span className="px-4 py-2 border border-border text-foreground text-sm">
                  Beach Games
                </span>
                <span className="px-4 py-2 border border-border text-foreground text-sm">
                  Marine Discovery
                </span>
                <span className="px-4 py-2 border border-border text-foreground text-sm">
                  Arts & Crafts
                </span>
                <span className="px-4 py-2 border border-border text-foreground text-sm">
                  Movie Nights
                </span>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Experiences;
