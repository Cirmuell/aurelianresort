import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";

// Import the hero image
import heroApartment from "@/assets/hero-apartment.jpg";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-background"
    >
      {/* Parallax Background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.img
          src={heroApartment}
          alt="Modern luxury apartment interior"
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </motion.div>

      {/* Gradient overlays for contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent z-[5]" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-[5]" />

      {/* Content - Golden ratio positioning */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 h-full flex items-center container mx-auto px-4 lg:px-8"
      >
        {/* Golden ratio: content takes ~61.8% of viewport width */}
        <div className="w-full lg:w-[61.8%] max-w-3xl">
          {/* Overline */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm lg:text-base font-medium tracking-[0.2em] uppercase text-accent mb-4 lg:mb-6"
          >
            Curated Living Spaces
          </motion.p>

          {/* Main Heading - Golden ratio line-height */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.1] text-foreground mb-6 lg:mb-8"
          >
            <span className="block">Where Design</span>
            <span className="block mt-2 lg:mt-3">
              Meets <span className="text-accent">Home</span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-base lg:text-lg text-muted-foreground max-w-md mb-8 lg:mb-12 leading-relaxed"
          >
            Discover thoughtfully designed apartments in prime locations. Each
            space crafted for modern living with exceptional attention to
            detail.
          </motion.p>

          {/* CTA Buttons - Golden ratio spacing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.a
              href="#apartments"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex justify-center items-center px-8 py-4 bg-accent text-accent-foreground font-medium rounded-full hover:opacity-90 transition-all shadow-lg shadow-accent/25"
            >
              Explore Apartments
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex justify-center items-center px-8 py-4 border border-foreground/30 text-foreground font-medium rounded-full hover:bg-foreground/5 hover:border-foreground/50 transition-all backdrop-blur-sm"
            >
              Learn More
            </motion.a>
          </motion.div>
        </div>

        {/* Stats - Right side accent (38.2% of remaining space) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="hidden lg:flex absolute right-8 xl:right-16 bottom-24 flex-col gap-8 items-end"
        >
          <div className="text-right">
            <p className="text-4xl xl:text-5xl font-serif font-medium text-foreground">
              200+
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
              Properties
            </p>
          </div>
          <div className="text-right">
            <p className="text-4xl xl:text-5xl font-serif font-medium text-foreground">
              98%
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
              Satisfaction
            </p>
          </div>
          <div className="text-right">
            <p className="text-4xl xl:text-5xl font-serif font-medium text-foreground">
              15+
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
              Neighborhoods
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden lg:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-wider">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
