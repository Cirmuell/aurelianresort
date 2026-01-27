import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

interface AboutProps {
  aboutImage: string;
}

const About = ({ aboutImage }: AboutProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  const features = [
    "Premium locations in the heart of the city",
    "Fully furnished with designer pieces",
    "Flexible lease terms available",
    "24/7 concierge service",
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-16 lg:py-32 bg-secondary/30"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden order-2 lg:order-1"
          >
            <motion.img
              style={{ y: imageY }}
              src={aboutImage}
              alt="Modern apartment living space"
              className="w-full h-[110%] object-cover"
            />
          </motion.div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-sm font-medium tracking-wider uppercase text-accent mb-4"
            >
              Why Maison
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-6 text-balance"
            >
              We believe in spaces that inspire
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-base lg:text-lg mb-8 lg:mb-10"
            >
              Every apartment in our collection is carefully selected for its 
              unique character, exceptional design, and prime location. We partner 
              with architects and designers to ensure each space meets the highest 
              standards of modern living.
            </motion.p>

            {/* Features List */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4 mb-10"
            >
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center">
                    <Check size={12} className="text-accent" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-border"
            >
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                  250+
                </p>
                <p className="text-sm text-muted-foreground mt-1">Properties</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                  98%
                </p>
                <p className="text-sm text-muted-foreground mt-1">Satisfaction</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
                  12+
                </p>
                <p className="text-sm text-muted-foreground mt-1">Years</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
