import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Maximize2, Users } from "lucide-react";

interface Room {
  image: string;
  title: string;
  location: string;
  bedrooms: number;
  size: string;
  price: string;
  slug?: string;
  description?: string;
}

interface FeaturedRoomsProps {
  rooms: Room[];
}

const FeaturedRooms = ({ rooms }: FeaturedRoomsProps) => {
  return (
    <section id="rooms" className="py-24 lg:py-40 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-16 h-px bg-accent" />
            <span className="text-xs uppercase tracking-luxury text-accent">
              Accommodations
            </span>
            <div className="w-16 h-px bg-accent" />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6"
          >
            Rooms & Suites
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto font-light"
          >
            Each sanctuary is designed for absolute comfort, featuring ocean views,
            private terraces, and bespoke amenities.
          </motion.p>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {rooms.map((room, index) => (
            <RoomCard key={room.title} room={room} index={index} />
          ))}
        </div>

        {/* View All Rooms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 lg:mt-24 text-center"
        >
          <Link
            to="/apartments"
            className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-luxury hover:bg-primary/90 transition-all duration-300 group"
          >
            View All Rooms
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const RoomCard = ({ room, index }: { room: Room; index: number }) => {
  const CardWrapper = room.slug ? Link : "div";
  const cardProps = room.slug ? { to: `/apartments/${room.slug}` } : {};

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group"
    >
      <CardWrapper {...(cardProps as any)} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden mb-6">
          <img
            src={room.image}
            alt={room.title}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />

          {/* View button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1 }}
            className="absolute top-6 right-6 w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <ArrowUpRight size={18} className="text-foreground" />
          </motion.div>

          {/* Price badge */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="backdrop-blur-xl bg-background/80 px-5 py-3 flex items-center justify-between">
              <span className="text-xs uppercase tracking-luxury text-muted-foreground">
                From
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-xl font-light text-foreground">
                  {room.price}
                </span>
                <span className="text-xs text-muted-foreground">/night</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <h3 className="font-serif text-2xl font-light text-foreground group-hover:text-accent transition-colors duration-300">
            {room.title}
          </h3>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-accent" />
              <span>{room.bedrooms === 0 ? "Studio" : `${room.bedrooms} Guests`}</span>
            </div>
            <div className="flex items-center gap-2">
              <Maximize2 size={14} className="text-accent" />
              <span>{room.size}</span>
            </div>
          </div>
        </div>
      </CardWrapper>
    </motion.article>
  );
};

export default FeaturedRooms;
