import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import FeaturesSection from "@/components/FeaturesSection"
import InterviewSimulator from "@/components/InterviewSimulator"
import Footer from "@/components/Footer"

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <InterviewSimulator />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
