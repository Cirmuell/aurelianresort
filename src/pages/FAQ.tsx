import { motion } from "framer-motion";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I make a reservation?",
    answer:
      "You can reserve a suite directly through our website by selecting your preferred dates and room type, or by contacting our concierge team. We'll confirm your booking within 24 hours.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Cancellations made more than 48 hours before check-in are fully refundable. Cancellations within 48 hours may incur a fee equivalent to one night's stay. Please refer to our Terms of Service for full details.",
  },
  {
    question: "What time is check-in and check-out?",
    answer:
      "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability.",
  },
  {
    question: "Do I need to book spa treatments in advance?",
    answer:
      "We recommend booking spa treatments at least 24 hours in advance to secure your preferred time and therapist. Walk-in appointments are accommodated based on availability.",
  },
  {
    question: "Is dining included with my stay?",
    answer:
      "Room rates do not include dining by default. However, we offer several packages that include breakfast, half-board, or full-board options. Our restaurants are also open to all guests for à la carte dining.",
  },
  {
    question: "What experiences and excursions are available?",
    answer:
      "We offer a curated selection of experiences including guided nature excursions, private yacht charters, cultural tours, wine tastings, and wellness retreats. Visit our Experiences page or speak with the concierge to plan your itinerary.",
  },
  {
    question: "Is the resort family-friendly?",
    answer:
      "Absolutely. We welcome families and offer dedicated children's activities, family suites, and kid-friendly dining menus. Babysitting services are also available upon request.",
  },
  {
    question: "How can I contact the resort?",
    answer:
      "You can reach us through the Reserve Now button on our website, by emailing concierge@aurelianresort.com, or by calling our front desk. Our team is available 24/7 to assist you.",
  },
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground">
              Everything you need to know about your stay at Aurelian Resort & Spa.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-xl px-6"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
