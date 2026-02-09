import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export type ContactFormType = 
  | "inquiry" 
  | "room_reservation" 
  | "spa_booking" 
  | "dining_reservation" 
  | "private_dining" 
  | "consultation";

interface ContactFormProps {
  type?: ContactFormType;
  title?: string;
  subtitle?: string;
}

const formSchema = z.object({
  first_name: z.string().min(1, "First name is required").max(100),
  last_name: z.string().min(1, "Last name is required").max(100),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().max(20).optional(),
  arrival_date: z.string().optional(),
  departure_date: z.string().optional(),
  guests: z.number().min(1).max(20).optional(),
  treatment: z.string().max(100).optional(),
  party_size: z.number().min(1).max(50).optional(),
  preferred_time: z.string().max(50).optional(),
  occasion: z.string().max(100).optional(),
  budget: z.string().max(50).optional(),
  message: z.string().max(1000).optional(),
});

const formConfigs: Record<ContactFormType, { title: string; subtitle: string; fields: string[] }> = {
  inquiry: {
    title: "Begin Your Journey",
    subtitle: "Our dedicated concierge team is available around the clock to assist with reservations, special requests, and personalized itineraries.",
    fields: ["name", "email", "arrival_date", "guests", "message"],
  },
  room_reservation: {
    title: "Reserve Your Stay",
    subtitle: "Complete your room reservation request. Our team will confirm availability within 24 hours.",
    fields: ["name", "email", "phone", "arrival_date", "departure_date", "guests", "message"],
  },
  spa_booking: {
    title: "Book Your Treatment",
    subtitle: "Reserve your spa experience. Our wellness concierge will confirm your appointment.",
    fields: ["name", "email", "phone", "treatment", "preferred_time", "message"],
  },
  dining_reservation: {
    title: "Reserve a Table",
    subtitle: "Request your dining reservation at The Azure. We'll confirm your booking shortly.",
    fields: ["name", "email", "phone", "party_size", "preferred_time", "occasion", "message"],
  },
  private_dining: {
    title: "Private Dining Inquiry",
    subtitle: "Plan an exclusive dining experience. Our events team will create a bespoke menu for your occasion.",
    fields: ["name", "email", "phone", "party_size", "occasion", "budget", "message"],
  },
  consultation: {
    title: "Book a Consultation",
    subtitle: "Schedule a personalized wellness consultation with our expert practitioners.",
    fields: ["name", "email", "phone", "preferred_time", "message"],
  },
};

const ContactForm = ({ type = "inquiry", title, subtitle }: ContactFormProps) => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    arrival_date: "",
    departure_date: "",
    guests: "",
    treatment: "",
    party_size: "",
    preferred_time: "",
    occasion: "",
    budget: "",
    message: "",
  });

  const config = formConfigs[type];
  const displayTitle = title || config.title;
  const displaySubtitle = subtitle || config.subtitle;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        type,
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        arrival_date: formData.arrival_date || null,
        departure_date: formData.departure_date || null,
        guests: formData.guests ? parseInt(formData.guests) : null,
        treatment: formData.treatment.trim() || null,
        party_size: formData.party_size ? parseInt(formData.party_size) : null,
        preferred_time: formData.preferred_time.trim() || null,
        occasion: formData.occasion.trim() || null,
        budget: formData.budget.trim() || null,
        message: formData.message.trim() || null,
      };

      formSchema.parse(payload);

      const { error } = await supabase.from("messages").insert(payload);

      if (error) throw error;

      setSubmitted(true);
      toast({
        title: "Message Sent",
        description: "Thank you for your inquiry. We'll be in touch shortly.",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        title: "Error",
        description: "Failed to send your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
          <Check size={32} className="text-accent" />
        </div>
        <h3 className="font-serif text-2xl text-primary-foreground mb-2">Thank You</h3>
        <p className="text-primary-foreground/70 mb-6">
          Your message has been received. Our concierge team will respond within 24 hours.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              first_name: "",
              last_name: "",
              email: "",
              phone: "",
              arrival_date: "",
              departure_date: "",
              guests: "",
              treatment: "",
              party_size: "",
              preferred_time: "",
              occasion: "",
              budget: "",
              message: "",
            });
          }}
          className="text-accent hover:underline text-sm"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const inputClass = "w-full px-0 py-3 bg-transparent border-0 border-b border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:border-accent transition-colors font-light";
  const labelClass = "block text-xs uppercase tracking-luxury text-primary-foreground/50 mb-3";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" className={labelClass}>First Name *</label>
          <input
            type="text"
            id="firstName"
            required
            value={formData.first_name}
            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
            className={inputClass}
            placeholder="John"
          />
        </div>
        <div>
          <label htmlFor="lastName" className={labelClass}>Last Name *</label>
          <input
            type="text"
            id="lastName"
            required
            value={formData.last_name}
            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
            className={inputClass}
            placeholder="Doe"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass}>Email *</label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={inputClass}
          placeholder="john@example.com"
        />
      </div>

      {/* Phone - shown for most form types */}
      {config.fields.includes("phone") && (
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={inputClass}
            placeholder="+1 (555) 123-4567"
          />
        </div>
      )}

      {/* Date Fields */}
      {(config.fields.includes("arrival_date") || config.fields.includes("departure_date")) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {config.fields.includes("arrival_date") && (
            <div>
              <label htmlFor="arrivalDate" className={labelClass}>
                {type === "room_reservation" ? "Check-in Date" : "Preferred Date"}
              </label>
              <input
                type="date"
                id="arrivalDate"
                value={formData.arrival_date}
                onChange={(e) => setFormData({ ...formData, arrival_date: e.target.value })}
                className={inputClass}
              />
            </div>
          )}
          {config.fields.includes("departure_date") && (
            <div>
              <label htmlFor="departureDate" className={labelClass}>Check-out Date</label>
              <input
                type="date"
                id="departureDate"
                value={formData.departure_date}
                onChange={(e) => setFormData({ ...formData, departure_date: e.target.value })}
                className={inputClass}
              />
            </div>
          )}
        </div>
      )}

      {/* Guests */}
      {config.fields.includes("guests") && (
        <div>
          <label htmlFor="guests" className={labelClass}>Number of Guests</label>
          <select
            id="guests"
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
            className={inputClass}
          >
            <option value="">Select guests</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
            ))}
          </select>
        </div>
      )}

      {/* Party Size - for dining */}
      {config.fields.includes("party_size") && (
        <div>
          <label htmlFor="partySize" className={labelClass}>Party Size</label>
          <select
            id="partySize"
            value={formData.party_size}
            onChange={(e) => setFormData({ ...formData, party_size: e.target.value })}
            className={inputClass}
          >
            <option value="">Select party size</option>
            {[2, 4, 6, 8, 10, 12, 15, 20, 25, 30].map((n) => (
              <option key={n} value={n}>{n} guests</option>
            ))}
          </select>
        </div>
      )}

      {/* Preferred Time */}
      {config.fields.includes("preferred_time") && (
        <div>
          <label htmlFor="preferredTime" className={labelClass}>Preferred Time</label>
          <select
            id="preferredTime"
            value={formData.preferred_time}
            onChange={(e) => setFormData({ ...formData, preferred_time: e.target.value })}
            className={inputClass}
          >
            <option value="">Select time</option>
            {type === "dining_reservation" || type === "private_dining" ? (
              <>
                <option value="18:00">6:00 PM</option>
                <option value="18:30">6:30 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="19:30">7:30 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="20:30">8:30 PM</option>
                <option value="21:00">9:00 PM</option>
              </>
            ) : (
              <>
                <option value="morning">Morning (9AM - 12PM)</option>
                <option value="afternoon">Afternoon (12PM - 5PM)</option>
                <option value="evening">Evening (5PM - 8PM)</option>
              </>
            )}
          </select>
        </div>
      )}

      {/* Treatment - for spa */}
      {config.fields.includes("treatment") && (
        <div>
          <label htmlFor="treatment" className={labelClass}>Treatment of Interest</label>
          <select
            id="treatment"
            value={formData.treatment}
            onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
            className={inputClass}
          >
            <option value="">Select treatment</option>
            <option value="Aurelian Journey">Aurelian Journey (180 min)</option>
            <option value="Ocean Renewal Ritual">Ocean Renewal Ritual (120 min)</option>
            <option value="Maldivian Massage">Maldivian Massage (90 min)</option>
            <option value="Diamond Radiance Facial">Diamond Radiance Facial (90 min)</option>
            <option value="Hydrating Ocean Facial">Hydrating Ocean Facial (60 min)</option>
            <option value="Full Body Exfoliation">Full Body Exfoliation (45 min)</option>
            <option value="Detox Body Wrap">Detox Body Wrap (75 min)</option>
            <option value="Wellness Consultation">Wellness Consultation</option>
          </select>
        </div>
      )}

      {/* Occasion */}
      {config.fields.includes("occasion") && (
        <div>
          <label htmlFor="occasion" className={labelClass}>Occasion</label>
          <select
            id="occasion"
            value={formData.occasion}
            onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
            className={inputClass}
          >
            <option value="">Select occasion</option>
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Engagement">Engagement</option>
            <option value="Corporate Event">Corporate Event</option>
            <option value="Wedding Reception">Wedding Reception</option>
            <option value="Special Celebration">Special Celebration</option>
            <option value="Romantic Dinner">Romantic Dinner</option>
            <option value="Other">Other</option>
          </select>
        </div>
      )}

      {/* Budget */}
      {config.fields.includes("budget") && (
        <div>
          <label htmlFor="budget" className={labelClass}>Estimated Budget</label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className={inputClass}
          >
            <option value="">Select budget range</option>
            <option value="$1,000 - $2,500">$1,000 - $2,500</option>
            <option value="$2,500 - $5,000">$2,500 - $5,000</option>
            <option value="$5,000 - $10,000">$5,000 - $10,000</option>
            <option value="$10,000+">$10,000+</option>
          </select>
        </div>
      )}

      {/* Message */}
      {config.fields.includes("message") && (
        <div>
          <label htmlFor="message" className={labelClass}>Special Requests</label>
          <textarea
            id="message"
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`${inputClass} resize-none`}
            placeholder="Tell us about your ideal experience..."
          />
        </div>
      )}

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-accent text-accent-foreground text-xs font-medium uppercase tracking-luxury hover:bg-accent/90 transition-colors mt-6 disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Inquiry
            <ArrowRight size={16} />
          </>
        )}
      </motion.button>
    </form>
  );
};

export default ContactForm;
