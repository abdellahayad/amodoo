import Header from "../components/landingpage/Header";
import Hero from "../components/landingpage/Hero";
import HowItWorks from "../components/landingpage/HowItWorks";
import Features from "../components/landingpage/Features";
import CallToAction from "../components/landingpage/CallToAction";
import AskedQuestions from "../components/landingpage/AskedQuestions";
import Footer from "../components/landingpage/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f4ee] text-[#0d211c]">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <CallToAction />
      <AskedQuestions />
      <Footer />
    </div>
  );
}

export default LandingPage;
