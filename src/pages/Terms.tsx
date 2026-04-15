import { motion } from "framer-motion";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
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
              Terms of Service
            </h1>
            <p className="text-muted-foreground">Last updated: April 2026</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="prose prose-neutral dark:prose-invert max-w-none"
          >
            <div className="space-y-8 text-muted-foreground">
              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  1. Acceptance of Terms
                </h2>
                <p>
                  By accessing and using the Aurelian Resort & Spa website and
                  services, you agree to be bound by these Terms of Service and all
                  applicable laws and regulations. If you do not agree with any part
                  of these terms, you may not use our services.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  2. Reservations & Cancellations
                </h2>
                <p>
                  All reservations are subject to availability and confirmation.
                  Cancellations made more than 48 hours prior to check-in are fully
                  refundable. Cancellations within 48 hours may be subject to a fee
                  equivalent to one night's stay. No-shows will be charged the full
                  reservation amount.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  3. Guest Conduct
                </h2>
                <p>
                  Guests are expected to conduct themselves with respect for fellow
                  guests, staff, and the property. Aurelian Resort & Spa reserves
                  the right to refuse service or terminate a stay if guest conduct
                  is deemed disruptive or damaging to the property.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  4. Spa & Dining Services
                </h2>
                <p>
                  Spa treatments and dining reservations are subject to separate
                  booking terms. Guests should arrive 15 minutes prior to scheduled
                  spa appointments. Late arrivals may result in shortened treatment
                  times without a reduction in fee.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  5. Liability
                </h2>
                <p>
                  While we take every precaution to ensure guest safety, Aurelian
                  Resort & Spa is not liable for personal injury, loss, or damage
                  to personal belongings during your stay. In-room safes are
                  provided for the safekeeping of valuables.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  6. Contact
                </h2>
                <p>
                  If you have any questions about these Terms of Service, please
                  contact us at legal@aurelianresort.com.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
