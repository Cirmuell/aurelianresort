import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User, Heart, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import aurelianLogo from "@/assets/aurelian-logo.webp";
import aurelianLogoDark from "@/assets/aurelian-logo-dark.webp";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showReserve, setShowReserve] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);
      setShowReserve(currentY <= 50 || currentY < lastScrollY);
      lastScrollY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const navItems = [
    { label: "Rooms & Suites", href: "/apartments" },
    { label: "Experiences", href: "/experiences" },
    { label: "Dining", href: "/dining" },
    { label: "Spa & Wellness", href: "/spa" },
  ];

  const isHomePage = location.pathname === "/";
  
  // Pages that have hero sections with dark backgrounds
  const hasHero = ["/", "/experiences", "/dining", "/spa"].includes(location.pathname);
  const showTransparent = hasHero && !isScrolled;

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("/#")) {
      if (isHomePage) {
        const element = document.querySelector(href.replace("/", ""));
        element?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => {
          const element = document.querySelector(href.replace("/", ""));
          element?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <>
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        showTransparent
          ? "bg-transparent py-6"
          : "bg-background backdrop-blur-xl shadow-sm py-3"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="relative flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <img
              src={showTransparent ? aurelianLogo : aurelianLogoDark}
              alt="Aurelian Resort & Spa"
              className="h-10 lg:h-12 w-auto transition-opacity duration-300"
            />
          </Link>

          {/* Desktop Navigation - absolutely centered to viewport */}
          <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-[58%]">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`link-underline text-xs font-medium uppercase tracking-luxury transition-colors ${
                  showTransparent 
                    ? "text-primary-foreground/80 hover:text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-6">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`rounded-full transition-colors ${
                      showTransparent 
                        ? "text-primary-foreground hover:bg-primary-foreground/10" 
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <User size={18} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-popover">
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    <User size={16} className="mr-2" />
                    My Reservations
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    <Heart size={16} className="mr-2" />
                    Saved Rooms
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut size={16} className="mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                onClick={() => navigate("/auth")}
                className={`text-xs uppercase tracking-luxury transition-colors ${
                  showTransparent 
                    ? "text-primary-foreground hover:bg-primary-foreground/10" 
                    : "text-foreground hover:bg-muted"
                }`}
              >
                Sign In
              </Button>
            )}

            <div className={`w-px h-6 ${showTransparent ? "bg-primary-foreground/20" : "bg-border"}`} />

            <motion.button
              onClick={() => handleNavClick("/#contact")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-luxury hover:bg-accent/90 transition-colors"
            >
              Reserve Now
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${
              showTransparent 
                ? "text-primary-foreground bg-black/40 backdrop-blur-md" 
                : "text-foreground bg-muted shadow-sm"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

    </motion.header>

      {/* Mobile Menu Overlay — rendered outside motion.header to avoid transform stacking context issues */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-[60] bg-primary/80 backdrop-blur-2xl backdrop-saturate-150"
          >
            {/* Close Button */}
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-primary-foreground"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="h-full flex flex-col px-6 pt-20 pb-8">
              {/* Nav Links */}
              <nav className="flex-1 flex flex-col justify-center gap-6">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    onClick={() => handleNavClick(item.href)}
                    className="text-2xl font-serif font-light text-primary-foreground text-left tracking-wide hover:text-accent transition-colors"
                  >
                    {item.label}
                  </motion.button>
                ))}

                <div className="h-px bg-primary-foreground/20 my-4" />

                {user ? (
                  <>
                    <motion.button
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      onClick={() => {
                        setIsOpen(false);
                        navigate("/dashboard");
                      }}
                      className="text-xl font-serif font-light text-primary-foreground text-left hover:text-accent transition-colors"
                    >
                      My Reservations
                    </motion.button>
                    <motion.button
                      initial={{ x: -30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.45 }}
                      onClick={() => {
                        setIsOpen(false);
                        handleSignOut();
                      }}
                      className="text-xl font-serif font-light text-primary-foreground/60 text-left hover:text-accent transition-colors"
                    >
                      Sign Out
                    </motion.button>
                  </>
                ) : (
                  <motion.button
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    onClick={() => {
                      setIsOpen(false);
                      navigate("/auth");
                    }}
                    className="text-xl font-serif font-light text-primary-foreground text-left hover:text-accent transition-colors"
                  >
                    Sign In
                  </motion.button>
                )}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Reserve Now button — mobile only, hides on scroll down */}
      <div className={`lg:hidden fixed bottom-0 left-0 right-0 z-[70] flex justify-center p-4 pb-safe pointer-events-none transition-transform duration-300 ${showReserve ? 'translate-y-0' : 'translate-y-full'}`}>
        <button
          onClick={() => handleNavClick("/#contact")}
          className="pointer-events-auto px-12 py-4 bg-accent/90 backdrop-blur-md border border-accent-foreground/10 text-accent-foreground font-medium text-sm uppercase tracking-luxury rounded-none shadow-[0_-4px_20px_rgba(0,0,0,0.15)]"
        >
          Reserve Now
        </button>
      </div>
    </>
  );
};

export default Header;
