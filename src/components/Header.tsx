import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User, Heart, LogOut, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    { label: "Contact", href: "/#contact" },
  ];

  const isHomePage = location.pathname === "/";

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
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-xl shadow-sm py-3"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className={`font-serif text-2xl lg:text-3xl font-light tracking-wide transition-colors duration-300 ${
              isScrolled ? "text-foreground" : "text-primary-foreground"
            }`}
          >
            Aurelian
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`link-underline text-xs font-medium uppercase tracking-luxury transition-colors ${
                  isScrolled 
                    ? "text-muted-foreground hover:text-foreground" 
                    : "text-primary-foreground/80 hover:text-primary-foreground"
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
                      isScrolled 
                        ? "text-foreground hover:bg-muted" 
                        : "text-primary-foreground hover:bg-primary-foreground/10"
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
                  isScrolled 
                    ? "text-foreground hover:bg-muted" 
                    : "text-primary-foreground hover:bg-primary-foreground/10"
                }`}
              >
                Sign In
              </Button>
            )}

            <div className={`w-px h-6 ${isScrolled ? "bg-border" : "bg-primary-foreground/20"}`} />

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
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? "text-foreground" : "text-primary-foreground"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "100dvh" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="lg:hidden overflow-hidden bg-primary/95 backdrop-blur-xl fixed inset-x-0 top-0"
        style={{ paddingTop: isScrolled ? "60px" : "84px" }}
      >
        <div className="container mx-auto px-4 py-8 flex flex-col h-full">
          {/* Nav Links with proper spacing */}
          <div className="flex-1 flex flex-col gap-4">
            {navItems.map((item, index) => (
              <motion.button
                key={item.label}
                initial={{ x: -20, opacity: 0 }}
                animate={isOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => handleNavClick(item.href)}
                className="text-lg font-serif font-light text-primary-foreground py-2 text-left tracking-wide"
              >
                {item.label}
              </motion.button>
            ))}

            <div className="h-px bg-primary-foreground/10 my-2" />

            {user ? (
              <>
                <motion.button
                  initial={{ x: -20, opacity: 0 }}
                  animate={isOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                  transition={{ delay: 0.4 }}
                  onClick={() => {
                    setIsOpen(false);
                    navigate("/dashboard");
                  }}
                  className="text-lg font-serif font-light text-primary-foreground py-2 text-left"
                >
                  My Reservations
                </motion.button>
                <motion.button
                  initial={{ x: -20, opacity: 0 }}
                  animate={isOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                  transition={{ delay: 0.45 }}
                  onClick={() => {
                    setIsOpen(false);
                    handleSignOut();
                  }}
                  className="text-lg font-serif font-light text-primary-foreground/60 py-2 text-left"
                >
                  Sign Out
                </motion.button>
              </>
            ) : (
              <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={isOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  setIsOpen(false);
                  navigate("/auth");
                }}
                className="text-lg font-serif font-light text-primary-foreground py-2 text-left"
              >
                Sign In
              </motion.button>
            )}
          </div>

          {/* Fixed Reserve Button at Bottom */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isOpen ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ delay: 0.5 }}
            className="pb-safe pt-4"
          >
            <button
              onClick={() => handleNavClick("/#contact")}
              className="w-full py-4 bg-accent text-accent-foreground font-medium text-sm uppercase tracking-luxury"
            >
              Reserve Now
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
