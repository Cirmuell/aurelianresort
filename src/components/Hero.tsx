import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowDown, Calendar, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import the hero image
import heroHotel from "@/assets/hero-hotel.jpg";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] min-h-[700px] overflow-hidden bg-primary"
    >
      {/* Cinematic Background with Parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <img
            src={heroHotel}
            alt="Luxury hotel lobby at sunset"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/30 to-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-transparent to-primary/50" />
        
        {/* Vignette effect */}
        <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.5)]" />
      </motion.div>

      {/* Animated grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />

      {/* Content */}
      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-20 h-full flex flex-col justify-center items-center text-center container mx-auto px-4 lg:px-8"
      >
        {/* Top decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-accent to-transparent mx-auto" />
        </motion.div>

        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-6"
        >
          <span className="text-xs sm:text-sm font-light tracking-luxury uppercase text-primary-foreground/70">
            Where Luxury Meets Serenity
          </span>
        </motion.div>

        {/* Main Heading */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-primary-foreground leading-[0.9] tracking-tight"
          >
            Aurelian
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-12 h-px bg-accent" />
          <span className="text-sm tracking-elegant uppercase text-primary-foreground/60 font-light">
            Resort & Spa
          </span>
          <div className="w-12 h-px bg-accent" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-base sm:text-lg text-primary-foreground/70 max-w-xl mb-12 font-light leading-relaxed"
        >
          Experience unparalleled elegance in our oceanfront sanctuary.
          Where every moment becomes an extraordinary memory.
        </motion.p>

        {/* Booking Widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="w-full max-w-4xl"
        >
          <div className="backdrop-blur-xl bg-background/10 border border-primary-foreground/10 rounded-sm p-4 lg:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {/* Check In */}
              <div className="text-left">
                <label className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-2 block">
                  Check In
                </label>
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Calendar size={18} className="text-accent" />
                  <span className="font-light">Select Date</span>
                </div>
              </div>

              {/* Check Out */}
              <div className="text-left">
                <label className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-2 block">
                  Check Out
                </label>
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Calendar size={18} className="text-accent" />
                  <span className="font-light">Select Date</span>
                </div>
              </div>

              {/* Guests */}
              <div className="text-left">
                <label className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-2 block">
                  Guests
                </label>
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Users size={18} className="text-accent" />
                  <span className="font-light">2 Adults</span>
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="w-full h-full min-h-[52px] bg-accent text-accent-foreground font-medium text-sm uppercase tracking-luxury transition-all duration-500 hover:bg-accent/90 flex items-center justify-center gap-2"
              >
                Check Availability
                <motion.span
                  animate={{ x: isHovered ? 5 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  →
                </motion.span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-luxury text-primary-foreground/40 font-light">
            Discover More
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} className="text-accent" />
          </motion.div>
        </motion.div>

        {/* Side Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-12 items-end"
        >
          {[
            { value: "5", label: "Star Luxury" },
            { value: "120", label: "Suites" },
            { value: "24/7", label: "Concierge" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2 + index * 0.2 }}
              className="text-right"
            >
              <p className="text-3xl font-serif font-light text-primary-foreground">
                {stat.value}
              </p>
              <p className="text-[10px] uppercase tracking-luxury text-primary-foreground/50 mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Location Badge */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="hidden xl:flex absolute left-8 bottom-24 items-center gap-3"
        >
          <MapPin size={14} className="text-accent" />
          <span className="text-xs uppercase tracking-luxury text-primary-foreground/50">
            Maldives, Indian Ocean
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
