import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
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
              Begin Your
              <br />
              <span className="text-accent">Journey</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-primary-foreground/70 text-lg mb-12 font-light leading-relaxed max-w-md"
            >
              Our dedicated concierge team is available around the clock to assist 
              with reservations, special requests, and personalized itineraries.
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
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label 
                    htmlFor="firstName" 
                    className="block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors font-light"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label 
                    htmlFor="lastName" 
                    className="block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors font-light"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors font-light"
                  placeholder="john@example.com"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label 
                    htmlFor="arrivalDate" 
                    className="block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3"
                  >
                    Arrival Date
                  </label>
                  <input
                    type="text"
                    id="arrivalDate"
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors font-light"
                    placeholder="Select date"
                  />
                </div>
                <div>
                  <label 
                    htmlFor="guests" 
                    className="block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3"
                  >
                    Guests
                  </label>
                  <input
                    type="text"
                    id="guests"
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors font-light"
                    placeholder="2 Adults"
                  />
                </div>
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className="block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3"
                >
                  Special Requests
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors resize-none font-light"
                  placeholder="Tell us about your ideal stay..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-luxury hover:bg-accent/90 transition-colors mt-6"
              >
                Send Inquiry
                <ArrowRight size={16} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
