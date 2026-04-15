import { motion } from "framer-motion";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Privacy = () => {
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
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">Last updated: April 2026</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8 text-muted-foreground"
          >
            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Information We Collect
              </h2>
              <p>
                At Aurelian Resort & Spa, we collect information you provide when
                making a reservation, creating an account, or contacting our
                concierge team — including your name, email address, phone number,
                payment details, and stay preferences. We also collect usage data
                automatically through cookies and similar technologies to enhance
                your browsing experience.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                How We Use Your Information
              </h2>
              <p>
                We use your information to manage reservations, personalize your
                stay, communicate about upcoming experiences and offers, process
                payments, and continually improve our services. Your preferences
                help us curate bespoke dining, spa, and excursion recommendations
                tailored to your interests.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Information Sharing
              </h2>
              <p>
                We do not sell your personal information. We may share select
                details with trusted partners who assist in delivering our
                services — such as payment processors, spa treatment providers,
                and experience operators — strictly to fulfill your reservations
                and enhance your stay.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Data Security
              </h2>
              <p>
                We employ industry-standard encryption and security protocols to
                protect your personal and payment information. Our systems are
                regularly audited to ensure the highest level of data protection
                for our guests.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Your Rights
              </h2>
              <p>
                You have the right to access, update, or delete your personal
                information at any time through your account settings or by
                contacting our team. You may also opt out of marketing
                communications by following the unsubscribe link in our emails.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us
                at privacy@aurelianresort.com or speak with our front desk team
                during your stay.
              </p>
            </section>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
