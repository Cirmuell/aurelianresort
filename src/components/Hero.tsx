import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDown, Calendar as CalendarIcon, Users, Minus, Plus } from "lucide-react";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

// Import the hero image
import heroHotel from "@/assets/hero-hotel.jpg";
import aurelianLogoWhite from "@/assets/aurelian-logo-white.png";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [checkOutOpen, setCheckOutOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [guestsOpen, setGuestsOpen] = useState(false);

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
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-primary"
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
        className="relative z-20 h-full flex flex-col justify-center items-center text-center container mx-auto px-4 lg:px-8 pt-16 pb-24 sm:pb-20"
      >
        {/* Top decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-4 sm:mb-8"
        >
          <div className="w-px h-12 sm:h-16 bg-gradient-to-b from-transparent via-accent to-transparent mx-auto" />
        </motion.div>

        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-4 sm:mb-6"
        >
          <span className="text-[10px] sm:text-xs font-light tracking-luxury uppercase text-primary-foreground/70">
            Where Luxury Meets Serenity
          </span>
        </motion.div>

        {/* Main Heading */}
        <div className="mb-4 sm:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            <img
              src={aurelianLogoWhite}
              alt="Aurelian"
              className="h-20 sm:h-28 md:h-36 lg:h-44 w-auto mx-auto"
            />
          </motion.div>
        </div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
        >
          <div className="w-8 sm:w-12 h-px bg-accent" />
          <span className="text-xs sm:text-sm tracking-elegant uppercase text-primary-foreground/60 font-light">
            Resort & Spa
          </span>
          <div className="w-8 sm:w-12 h-px bg-accent" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-sm sm:text-base lg:text-lg text-primary-foreground/70 max-w-md sm:max-w-xl mb-6 sm:mb-8 font-light leading-relaxed px-4"
        >
          Experience unparalleled elegance in our oceanfront sanctuary.
          Where every moment becomes an extraordinary memory.
        </motion.p>

        {/* Booking Widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="w-full max-w-4xl px-2 sm:px-0"
        >
          <div className="backdrop-blur-xl bg-background/10 border border-primary-foreground/10 rounded-sm p-3 sm:p-4 lg:p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {/* Check In */}
              <Popover open={checkInOpen} onOpenChange={setCheckInOpen}>
                <PopoverTrigger asChild>
                  <button className="text-left cursor-pointer">
                    <label className="text-[10px] sm:text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1 sm:mb-2 block pointer-events-none">
                      Check In
                    </label>
                    <div className="flex items-center gap-2 text-primary-foreground">
                      <CalendarIcon size={14} className="text-accent sm:w-[18px] sm:h-[18px]" />
                      <span className="font-light text-sm sm:text-base">
                        {checkIn ? format(checkIn, "MMM d, yyyy") : "Select Date"}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkIn}
                    onSelect={(date) => { setCheckIn(date); setCheckInOpen(false); }}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              {/* Check Out */}
              <Popover open={checkOutOpen} onOpenChange={setCheckOutOpen}>
                <PopoverTrigger asChild>
                  <button className="text-left cursor-pointer">
                    <label className="text-[10px] sm:text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1 sm:mb-2 block pointer-events-none">
                      Check Out
                    </label>
                    <div className="flex items-center gap-2 text-primary-foreground">
                      <CalendarIcon size={14} className="text-accent sm:w-[18px] sm:h-[18px]" />
                      <span className="font-light text-sm sm:text-base">
                        {checkOut ? format(checkOut, "MMM d, yyyy") : "Select Date"}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkOut}
                    onSelect={(date) => { setCheckOut(date); setCheckOutOpen(false); }}
                    disabled={(date) => date < (checkIn || new Date())}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              {/* Guests */}
              <Popover open={guestsOpen} onOpenChange={setGuestsOpen}>
                <PopoverTrigger asChild>
                  <button className="text-left cursor-pointer">
                    <label className="text-[10px] sm:text-xs uppercase tracking-luxury text-primary-foreground/50 mb-1 sm:mb-2 block pointer-events-none">
                      Guests
                    </label>
                    <div className="flex items-center gap-2 text-primary-foreground">
                      <Users size={14} className="text-accent sm:w-[18px] sm:h-[18px]" />
                      <span className="font-light text-sm sm:text-base">{guests} {guests === 1 ? "Guest" : "Guests"}</span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-48 p-4" align="start">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Guests</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm w-4 text-center">{guests}</span>
                      <button
                        onClick={() => setGuests(Math.min(10, guests + 1))}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                onClick={() => {
                  const params = new URLSearchParams();
                  if (checkIn) params.set("checkIn", format(checkIn, "yyyy-MM-dd"));
                  if (checkOut) params.set("checkOut", format(checkOut, "yyyy-MM-dd"));
                  params.set("guests", String(guests));
                  navigate(`/apartments?${params.toString()}`);
                }}
                className="col-span-2 lg:col-span-1 w-full h-12 sm:h-full sm:min-h-[52px] bg-accent text-accent-foreground font-medium text-xs sm:text-sm uppercase tracking-luxury transition-all duration-500 hover:bg-accent/90 flex items-center justify-center gap-2"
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

        {/* Scroll Indicator - positioned within content flow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-6 sm:mt-8 flex flex-col items-center gap-2"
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
      </motion.div>

      {/* Side Stats - hidden on mobile/tablet */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-12 items-end z-20"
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
    </section>
  );
};

export default Hero;
