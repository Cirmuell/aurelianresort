import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedApartments from "@/components/FeaturedApartments";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Images
import heroImage from "@/assets/hero-apartment.jpg";
import apartment1 from "@/assets/apartment-1.jpg";
import apartment2 from "@/assets/apartment-2.jpg";
import apartment3 from "@/assets/apartment-3.jpg";
import aboutImage from "@/assets/about-apartment.jpg";

const apartments = [
  {
    image: apartment1,
    title: "The Skyline Loft",
    location: "Downtown, Manhattan",
    bedrooms: 2,
    size: "1,200 sq ft",
    price: "$4,500",
  },
  {
    image: apartment2,
    title: "Nordic Haven",
    location: "Williamsburg, Brooklyn",
    bedrooms: 1,
    size: "850 sq ft",
    price: "$3,200",
  },
  {
    image: apartment3,
    title: "The Gallery Suite",
    location: "SoHo, Manhattan",
    bedrooms: 3,
    size: "1,800 sq ft",
    price: "$7,800",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <Header />
      <main>
        <Hero heroImage={heroImage} />
        <FeaturedApartments apartments={apartments} />
        <About aboutImage={aboutImage} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
