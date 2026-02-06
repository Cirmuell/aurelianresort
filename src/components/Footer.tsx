import { motion } from "framer-motion";
import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    resort: [
      { label: "Rooms & Suites", href: "/apartments", isRoute: true },
      { label: "Dining", href: "/#dining", isAnchor: true },
      { label: "Spa & Wellness", href: "/#spa", isAnchor: true },
      { label: "Experiences", href: "/#about", isAnchor: true },
    ],
    information: [
      { label: "About Us", href: "/#about", isAnchor: true },
      { label: "Contact", href: "/#contact", isAnchor: true },
      { label: "Careers", href: "/careers", isRoute: true },
      { label: "Press", href: "/press", isRoute: true },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy", isRoute: true },
      { label: "Terms of Service", href: "/terms", isRoute: true },
      { label: "FAQ", href: "/faq", isRoute: true },
    ],
    social: [
      { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
      { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
      { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
      { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    ],
  };

  const handleAnchorClick = (href: string) => {
    if (window.location.pathname === "/") {
      const element = document.querySelector(href.replace("/", ""));
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = href;
    }
  };

  return (
    <footer className="py-16 lg:py-24 bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="font-serif text-3xl font-light text-background">
              Aurelian
            </Link>
            <p className="text-background/60 text-sm mt-4 max-w-xs font-light leading-relaxed">
              Where luxury meets serenity. An oceanfront sanctuary in the heart of the Maldives.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-8">
              {links.social.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center border border-background/20 text-background/60 hover:text-background hover:border-accent transition-colors"
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Resort Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-luxury text-background/40 mb-6">
              Resort
            </h4>
            <ul className="space-y-4">
              {links.resort.map((link) => (
                <li key={link.label}>
                  {link.isAnchor ? (
                    <button
                      onClick={() => handleAnchorClick(link.href)}
                      className="text-sm text-background/60 hover:text-background transition-colors font-light"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors font-light"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Information Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-luxury text-background/40 mb-6">
              Information
            </h4>
            <ul className="space-y-4">
              {links.information.map((link) => (
                <li key={link.label}>
                  {link.isAnchor ? (
                    <button
                      onClick={() => handleAnchorClick(link.href)}
                      className="text-sm text-background/60 hover:text-background transition-colors font-light"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-background/60 hover:text-background transition-colors font-light"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-luxury text-background/40 mb-6">
              Legal
            </h4>
            <ul className="space-y-4">
              {links.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-luxury text-background/40 mb-6">
              Newsletter
            </h4>
            <p className="text-sm text-background/60 font-light mb-4">
              Exclusive offers and updates
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-0 py-2 bg-transparent border-0 border-b border-background/20 text-background placeholder:text-background/30 focus:outline-none focus:border-accent text-sm font-light"
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-background/10 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/40 font-light">
            © {currentYear} Aurelian Resort & Spa. All rights reserved.
          </p>
          <p className="text-xs text-background/40 font-light">
            North Malé Atoll, Maldives
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
