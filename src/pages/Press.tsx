import { motion } from "framer-motion";
import { ExternalLink, Download } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const pressArticles = [
  {
    publication: "The New York Times",
    title: "Maison Is Redefining Apartment Hunting for the Design-Conscious",
    date: "December 2025",
    url: "#",
  },
  {
    publication: "Architectural Digest",
    title: "The Curated Rental Platform That's Changing How We Find Homes",
    date: "November 2025",
    url: "#",
  },
  {
    publication: "Forbes",
    title: "30 Under 30: The Founders Behind Maison's Rapid Growth",
    date: "October 2025",
    url: "#",
  },
  {
    publication: "Curbed",
    title: "Why Design-Forward Renters Are Flocking to This New Platform",
    date: "September 2025",
    url: "#",
  },
];

const Press = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mb-16"
          >
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Press & Media
            </h1>
            <p className="text-lg text-muted-foreground">
              Read about Maison in the news and access our media resources.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <h2 className="font-serif text-2xl font-medium text-foreground mb-6">
                Recent Coverage
              </h2>
              <div className="space-y-4">
                {pressArticles.map((article, index) => (
                  <motion.a
                    key={article.title}
                    href={article.url}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="block bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-accent font-medium mb-1">
                          {article.publication}
                        </p>
                        <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-accent transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-2">
                          {article.date}
                        </p>
                      </div>
                      <ExternalLink
                        size={20}
                        className="text-muted-foreground flex-shrink-0"
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  Media Contact
                </h2>
                <p className="text-muted-foreground mb-4">
                  For press inquiries, please reach out to our communications team.
                </p>
                <a
                  href="mailto:press@maison.com"
                  className="text-accent hover:underline"
                >
                  press@maison.com
                </a>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  Brand Assets
                </h2>
                <p className="text-muted-foreground mb-4">
                  Download our logo and brand guidelines for editorial use.
                </p>
                <Button variant="outline" className="gap-2">
                  <Download size={16} />
                  Press Kit
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Press;
