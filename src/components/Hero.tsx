import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

// Import the layered hero images
import heroMountain from "@/assets/hero-mountain.png";
import heroBuilding from "@/assets/hero-building.png";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [buildingLanded, setBuildingLanded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Dust particle component
  const DustParticle = ({ delay, x, size, yOffset }: { delay: number; x: number; size: number; yOffset?: number }) => (
    <motion.div
      className="absolute rounded-full bg-foreground/20"
      style={{
        width: size,
        height: size,
        bottom: `calc(18% + ${yOffset || 0}px)`,
        left: `calc(50% + ${x}px)`,
      }}
      initial={{ opacity: 0, y: 0, scale: 0 }}
      animate={buildingLanded ? {
        opacity: [0, 0.7, 0.5, 0],
        y: [0, -20 - Math.random() * 30, -40 - Math.random() * 20, -60],
        x: [0, x * 0.3, x * 0.8, x * 1.5],
        scale: [0, 1.2, 1, 0.3],
      } : {}}
      transition={{
        duration: 1.2,
        delay: delay,
        ease: "easeOut",
      }}
    />
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-muted"
    >
      {/* Parallax Background - Mountain */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0"
      >
        <motion.img
          src={heroMountain}
          alt="Mountain landscape background"
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </motion.div>

      {/* Building Layer - Drops in with animation */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-[5] flex items-end justify-center pointer-events-none"
      >
        {/* Ground impact shadow - appears before building lands */}
        <motion.div
          className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[70%] max-w-[1000px] h-12 bg-foreground/20 rounded-[100%] blur-2xl"
          initial={{ opacity: 0, scaleX: 0.3, scaleY: 0.5 }}
          animate={buildingLanded ? { 
            opacity: [0, 0.8, 0.4],
            scaleX: [0.3, 1.4, 1],
            scaleY: [0.5, 1.2, 0.8],
          } : {}}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        />

        {/* The Building */}
        <motion.img
          src={heroBuilding}
          alt="Modern luxury building"
          className="w-[90%] sm:w-[85%] lg:w-[80%] max-w-[1100px] h-auto object-contain relative"
          style={{ marginBottom: "-2%" }}
          initial={{ 
            y: "-120vh", 
            opacity: 0,
            scale: 1.02,
          }}
          animate={{ 
            y: 0, 
            opacity: 1,
            scale: [1.02, 1.02, 0.98, 1],
          }}
          transition={{
            delay: 1.2,
            duration: 1.8,
            ease: [0.25, 0.1, 0.25, 1],
            scale: {
              delay: 1.2,
              duration: 1.8,
              times: [0, 0.85, 0.92, 1],
              ease: "easeOut",
            }
          }}
          onAnimationComplete={() => setBuildingLanded(true)}
        />
        
        {/* Dust particles - left side */}
        {buildingLanded && (
          <>
            <DustParticle delay={0} x={-180} size={10} yOffset={5} />
            <DustParticle delay={0.03} x={-130} size={8} yOffset={-3} />
            <DustParticle delay={0.06} x={-220} size={6} yOffset={8} />
            <DustParticle delay={0.02} x={-90} size={12} yOffset={0} />
            <DustParticle delay={0.08} x={-260} size={7} yOffset={-5} />
            <DustParticle delay={0.04} x={-50} size={9} yOffset={3} />
            
            {/* Dust particles - right side */}
            <DustParticle delay={0.01} x={180} size={10} yOffset={5} />
            <DustParticle delay={0.04} x={130} size={8} yOffset={-3} />
            <DustParticle delay={0.07} x={220} size={6} yOffset={8} />
            <DustParticle delay={0.03} x={90} size={12} yOffset={0} />
            <DustParticle delay={0.09} x={260} size={7} yOffset={-5} />
            <DustParticle delay={0.05} x={50} size={9} yOffset={3} />
            
            {/* Center dust burst */}
            <DustParticle delay={0.02} x={-20} size={14} yOffset={10} />
            <DustParticle delay={0.04} x={20} size={14} yOffset={10} />
            <DustParticle delay={0.01} x={0} size={16} yOffset={15} />
          </>
        )}
      </motion.div>

      {/* Screen shake container */}
      <motion.div
        className="absolute inset-0 z-[6] pointer-events-none"
        animate={buildingLanded ? {
          x: [0, -4, 4, -3, 3, -2, 2, -1, 1, 0],
          y: [0, 3, -3, 2, -2, 1, -1, 0.5, -0.5, 0],
        } : {}}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
      />

      {/* Gradient overlay on top */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background z-[7] pointer-events-none" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col justify-end pb-16 lg:pb-24 container mx-auto px-4 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Overline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.2 }}
            className="text-sm lg:text-base font-medium tracking-wider uppercase text-muted-foreground mb-4 lg:mb-6"
          >
            Curated Living Spaces
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.4 }}
            className="font-serif text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-medium leading-[1.1] text-foreground mb-6 lg:mb-8 text-balance"
          >
            Where Design
            <br />
            Meets Home
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.6 }}
            className="text-base lg:text-lg text-muted-foreground max-w-lg mb-8 lg:mb-12"
          >
            Discover thoughtfully designed apartments in prime locations. 
            Each space crafted for modern living.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.a
              href="#apartments"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex justify-center items-center px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:opacity-90 transition-opacity"
            >
              Explore Apartments
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex justify-center items-center px-8 py-4 border border-foreground/20 text-foreground font-medium rounded-full hover:bg-foreground/5 transition-colors"
            >
              Learn More
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={20} className="text-muted-foreground" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
