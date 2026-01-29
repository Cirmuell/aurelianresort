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
    question: "How do I schedule a viewing?",
    answer:
      "You can schedule a viewing by clicking on any apartment listing and using the 'Schedule a Viewing' form. Choose your preferred date and time, and our team will confirm your appointment within 24 hours.",
  },
  {
    question: "What documents do I need to apply?",
    answer:
      "Typically, you'll need a valid ID, proof of income (pay stubs or employment letter), references from previous landlords, and a completed application form. Our team will guide you through the specific requirements for each property.",
  },
  {
    question: "Is there an application fee?",
    answer:
      "Application fees vary by property. Most applications include a credit check fee. We strive to keep these costs minimal and transparent throughout the process.",
  },
  {
    question: "How long does the approval process take?",
    answer:
      "Once we receive your complete application, the approval process typically takes 2-3 business days. We'll keep you updated at every step via email.",
  },
  {
    question: "Can I negotiate the rent?",
    answer:
      "Rental terms are set by property owners, but we're happy to facilitate discussions about lease terms, move-in dates, and other arrangements that work for both parties.",
  },
  {
    question: "What's included in the rent?",
    answer:
      "Inclusions vary by property and are clearly listed on each apartment page. Common inclusions may be water, trash, and building amenities. Individual utilities are typically the tenant's responsibility.",
  },
  {
    question: "Do you accept pets?",
    answer:
      "Pet policies vary by property. Apartments that are pet-friendly will display a 'Pet Friendly' tag in their amenities. Additional deposits or monthly pet fees may apply.",
  },
  {
    question: "How do I save apartments I'm interested in?",
    answer:
      "Create an account and click the heart icon on any apartment to save it to your favorites. You can access all saved apartments from your dashboard.",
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
              Find answers to common questions about renting with Maison.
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
