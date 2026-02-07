import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Waves, Leaf, Gem } from "lucide-react";

// Import images
import spaImage from "@/assets/amenities/spa.jpg";

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  const experiences = [
    {
      icon: Waves,
      title: "Oceanfront Serenity",
      description: "Private beach access with pristine white sands and crystal-clear waters.",
    },
    {
      icon: Sparkles,
      title: "World-Class Spa",
      description: "Holistic treatments inspired by ancient wellness traditions.",
    },
    {
      icon: Gem,
      title: "Michelin Dining",
      description: "Five distinctive restaurants featuring global and local cuisines.",
    },
    {
      icon: Leaf,
      title: "Sustainable Luxury",
      description: "Eco-conscious practices without compromising on elegance.",
    },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-24 lg:py-40 bg-background relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_var(--foreground)_1px,_transparent_0)] [background-size:48px_48px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-16 h-px bg-accent" />
            <span className="text-xs uppercase tracking-luxury text-accent">
              The Experience
            </span>
            <div className="w-16 h-px bg-accent" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-foreground mb-6"
          >
            Where Every Detail
            <br />
            <span className="text-accent">Tells a Story</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Nestled along the pristine shores of the Indian Ocean, Aurelian offers
            an escape where timeless elegance meets modern sophistication.
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative aspect-[3/4] overflow-hidden"
          >
            <motion.img
              style={{ y: imageY }}
              src={spaImage}
              alt="Aurelian spa and wellness"
              className="w-full h-[120%] object-cover"
            />
            
            {/* Decorative frame */}
            <div className="absolute inset-4 border border-accent/30 pointer-events-none" />
            
            {/* Stats overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 backdrop-blur-xl bg-background/80 p-4 sm:p-6"
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                <div>
                  <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-light text-foreground">15</p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-luxury text-muted-foreground mt-1">Years</p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-light text-foreground">98%</p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-luxury text-muted-foreground mt-1">Satisfaction</p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl lg:text-3xl font-light text-foreground">5★</p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-luxury text-muted-foreground mt-1">Rating</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Experiences Grid */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex gap-6 p-6 hover:bg-secondary/50 transition-colors duration-500"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-accent/30 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  <exp.icon size={20} className="text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-light text-foreground mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-foreground italic leading-relaxed">
            "A sanctuary where the art of hospitality is perfected,
            and every guest becomes family."
          </blockquote>
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="w-8 h-px bg-accent" />
            <span className="text-xs uppercase tracking-luxury text-muted-foreground">
              Condé Nast Traveler
            </span>
            <div className="w-8 h-px bg-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
