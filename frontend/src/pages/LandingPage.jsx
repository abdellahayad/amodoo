import Header from "../components/Header";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
//impelent all of this
// import Features from "../components/Features";
// import TravelGroups from "../components/TravelGroups";
// import PlanTogether from "../components/PlanTogether";
// import Chat from "../components/Chat";
// import PopularTrips from "../components/PopularTrips";
// import CTA from "../components/CTA";
// import FAQ from "../components/FAQ";
// import Footer from "../components/Footer";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f4ee] text-[#0d211c] font-sans">
      <Header />
      <Hero />
      <HowItWorks />
      {/* <Features /> */}
      {/* <TravelGroups />
      <PlanTogether />
      <Chat />
      <PopularTrips />
      <CTA />
      <FAQ />
      <Footer /> */}
    </div>
  );
}

export default LandingPage;
