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
  const DustParticle = ({ delay, x, size }: { delay: number; x: number; size: number }) => (
    <motion.div
      className="absolute rounded-full bg-muted-foreground/30"
      style={{
        width: size,
        height: size,
        bottom: "28%",
        left: `calc(50% + ${x}px)`,
      }}
      initial={{ opacity: 0, y: 0, scale: 0 }}
      animate={buildingLanded ? {
        opacity: [0, 0.8, 0],
        y: [0, -30 - Math.random() * 40, -60 - Math.random() * 30],
        x: [0, x * 0.5, x * 1.2],
        scale: [0, 1, 0.5],
      } : {}}
      transition={{
        duration: 0.8,
        delay: delay,
        ease: "easeOut",
      }}
    />
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] min-h-[600px] overflow-hidden"
    >
      {/* Parallax Background - Mountain */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background z-10" />
        <motion.img
          src={heroMountain}
          alt="Mountain landscape background"
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </motion.div>

      {/* Building Layer - Drops in with animation */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-[5] flex items-end justify-center"
      >
        <motion.img
          src={heroBuilding}
          alt="Modern luxury building"
          className="w-[60%] max-w-[900px] h-auto object-contain relative"
          style={{ marginBottom: "5%" }}
          initial={{ 
            y: "-100vh", 
            opacity: 0,
            scale: 1.05,
          }}
          animate={{ 
            y: 0, 
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.8,
            duration: 0.9,
            ease: [0.22, 0.8, 0.36, 1], // Custom easing for "thud" feel
          }}
          onAnimationComplete={() => setBuildingLanded(true)}
        />
        
        {/* Ground impact shadow/glow */}
        <motion.div
          className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[50%] max-w-[700px] h-8 bg-foreground/10 rounded-full blur-xl"
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={buildingLanded ? { 
            opacity: [0, 0.6, 0.3],
            scaleX: [0.5, 1.3, 1],
          } : {}}
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
        />

        {/* Dust particles */}
        {buildingLanded && (
          <>
            <DustParticle delay={0} x={-120} size={8} />
            <DustParticle delay={0.02} x={-80} size={6} />
            <DustParticle delay={0.04} x={-40} size={10} />
            <DustParticle delay={0.01} x={-160} size={5} />
            <DustParticle delay={0.05} x={40} size={7} />
            <DustParticle delay={0.03} x={80} size={9} />
            <DustParticle delay={0.06} x={120} size={6} />
            <DustParticle delay={0.02} x={160} size={8} />
            <DustParticle delay={0.04} x={-200} size={4} />
            <DustParticle delay={0.07} x={200} size={5} />
            <DustParticle delay={0.03} x={-60} size={12} />
            <DustParticle delay={0.05} x={60} size={11} />
          </>
        )}

        {/* Screen shake effect on landing */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={buildingLanded ? {
            x: [0, -3, 3, -2, 2, -1, 1, 0],
            y: [0, 2, -2, 1, -1, 0.5, -0.5, 0],
          } : {}}
          transition={{
            duration: 0.4,
            ease: "easeOut",
          }}
        />
      </motion.div>

      {/* Gradient overlay on top */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background z-[6] pointer-events-none" />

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
            transition={{ duration: 0.6, delay: 1.8 }}
            className="text-sm lg:text-base font-medium tracking-wider uppercase text-muted-foreground mb-4 lg:mb-6"
          >
            Curated Living Spaces
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9 }}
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
            transition={{ duration: 0.6, delay: 2.1 }}
            className="text-base lg:text-lg text-muted-foreground max-w-lg mb-8 lg:mb-12"
          >
            Discover thoughtfully designed apartments in prime locations. 
            Each space crafted for modern living.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.3 }}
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
          transition={{ delay: 2.8 }}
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
