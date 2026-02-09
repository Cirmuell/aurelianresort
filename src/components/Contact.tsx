import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ContactForm, { ContactFormType } from "@/components/forms/ContactForm";

interface ContactProps {
  formType?: ContactFormType;
  title?: string;
  subtitle?: string;
}

const Contact = ({ formType = "inquiry", title, subtitle }: ContactProps) => {
  return (
    <section id="contact" className="py-24 lg:py-40 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-16 h-px bg-accent" />
              <span className="text-xs uppercase tracking-luxury text-primary-foreground/60">
                Contact Us
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light mb-8"
            >
              {title || "Begin Your"}
              <br />
              <span className="text-accent">{title ? "" : "Journey"}</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-primary-foreground/70 text-lg mb-12 font-light leading-relaxed max-w-md"
            >
              {subtitle || "Our dedicated concierge team is available around the clock to assist with reservations, special requests, and personalized itineraries."}
            </motion.p>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20">
                  <MapPin size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1">
                    Location
                  </p>
                  <p className="text-primary-foreground font-light">
                    North Malé Atoll, Maldives
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20">
                  <Mail size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1">
                    Email
                  </p>
                  <a 
                    href="mailto:reservations@aurelian.com"
                    className="text-primary-foreground font-light hover:text-accent transition-colors"
                  >
                    reservations@aurelian.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20">
                  <Phone size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1">
                    Phone
                  </p>
                  <a 
                    href="tel:+9601234567"
                    className="text-primary-foreground font-light hover:text-accent transition-colors"
                  >
                    +960 123 4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-primary-foreground/20">
                  <Clock size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1">
                    Concierge
                  </p>
                  <p className="text-primary-foreground font-light">
                    24 Hours, 7 Days a Week
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ContactForm type={formType} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
