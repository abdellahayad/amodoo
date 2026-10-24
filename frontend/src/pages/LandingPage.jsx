import Header from "../components/landingpage/Header";
import Hero from "../components/landingpage/Hero";
import HowItWorks from "../components/landingpage/HowItWorks";
import Features from "../components/landingpage/Features";
// import TravelGroups from "../components/landingpage/TravelGroups";
// import PlanTogether from "../components/landingpage/PlanTogether";
// import Chat from "../components/landingpage/Chat";
// import PopularTrips from "../components/landingpage/PopularTrips";
import CTA from "../components/landingpage/CTA";
import FAQ from "../components/landingpage/FAQ";
import Footer from "../components/landingpage/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f4ee] text-[#0d211c]">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      {/* <TravelGroups />
      <PlanTogether />
      <Chat />
      <PopularTrips />*/}
      <CTA />
      <FAQ />
      <Footer />
    </div>
  );
}

export default LandingPage;
