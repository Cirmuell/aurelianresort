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
            <p className="text-muted-foreground">Last updated: January 2026</p>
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
                  By accessing and using the Maison platform, you agree to be bound by
                  these Terms of Service and all applicable laws and regulations. If you
                  do not agree with any part of these terms, you may not use our services.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  2. Use of Service
                </h2>
                <p>
                  Maison provides a platform connecting prospective tenants with apartment
                  listings. You agree to use the service only for lawful purposes and in
                  accordance with these terms. You are responsible for maintaining the
                  confidentiality of your account information.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  3. User Accounts
                </h2>
                <p>
                  When you create an account, you must provide accurate and complete
                  information. You are responsible for all activities that occur under
                  your account and must notify us immediately of any unauthorized use.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  4. Listing Information
                </h2>
                <p>
                  While we strive to ensure all listing information is accurate, we cannot
                  guarantee the accuracy of all details. Property availability, pricing,
                  and features are subject to change without notice.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  5. Privacy
                </h2>
                <p>
                  Your privacy is important to us. Please review our Privacy Policy to
                  understand how we collect, use, and protect your personal information.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  6. Contact
                </h2>
                <p>
                  If you have any questions about these Terms of Service, please contact
                  us at legal@maison.com.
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
