import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const positions = [
  {
    title: "Senior Product Designer",
    department: "Design",
    location: "New York, NY",
    type: "Full-time",
  },
  {
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Real Estate Agent",
    department: "Sales",
    location: "Brooklyn, NY",
    type: "Full-time",
  },
  {
    title: "Marketing Manager",
    department: "Marketing",
    location: "New York, NY",
    type: "Full-time",
  },
];

const Careers = () => {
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
              Join Our Team
            </h1>
            <p className="text-lg text-muted-foreground">
              Help us transform the apartment rental experience. We're looking
              for passionate people who care about design, technology, and
              making cities more livable.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid gap-4 max-w-3xl"
          >
            <h2 className="font-serif text-2xl font-medium text-foreground mb-4">
              Open Positions
            </h2>
            {positions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-sm text-accent font-medium mb-1">
                      {position.department}
                    </p>
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" className="self-start">
                    Apply Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16 p-8 bg-card border border-border rounded-2xl max-w-3xl"
          >
            <Briefcase size={32} className="text-accent mb-4" />
            <h2 className="font-serif text-2xl font-medium text-foreground mb-2">
              Don't see a fit?
            </h2>
            <p className="text-muted-foreground mb-4">
              We're always looking for talented people. Send us your resume and
              we'll reach out when we have an opening that matches your skills.
            </p>
            <Button>Send General Application</Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;
