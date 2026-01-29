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
            <p className="text-muted-foreground">Last updated: January 2026</p>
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
                We collect information you provide directly, such as your name, email
                address, phone number, and preferences when you create an account or
                contact us. We also collect usage data automatically through cookies
                and similar technologies.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                How We Use Your Information
              </h2>
              <p>
                We use your information to provide and improve our services, communicate
                with you about listings and appointments, personalize your experience,
                and ensure the security of our platform.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Information Sharing
              </h2>
              <p>
                We do not sell your personal information. We may share information with
                property owners when you schedule a viewing or submit an application,
                and with service providers who assist in operating our platform.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Your Rights
              </h2>
              <p>
                You have the right to access, update, or delete your personal information
                at any time through your account settings. You may also opt out of
                marketing communications by following the unsubscribe link in our emails.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at
                privacy@maison.com.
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
