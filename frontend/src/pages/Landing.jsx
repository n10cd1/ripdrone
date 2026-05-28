import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Mission from "@/components/Mission";
import HowItWorks from "@/components/HowItWorks";
import ProductTiers from "@/components/ProductTiers";
import Advantage from "@/components/Advantage";
import Customers from "@/components/Customers";
import Founders from "@/components/Founders";
import Waitlist from "@/components/Waitlist";
import InvestorInquiry from "@/components/InvestorInquiry";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Landing() {
  const [contactCtx, setContactCtx] = useState({
    subject: "General Inquiry",
    org: null,
  });

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToInvestors = () => {
    document.getElementById("investors")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  const tierContact = (tierId) => {
    const map = {
      consumer: { subject: "Consumer Tier — Pricing & Info", org: "Family / Consumer" },
      business: { subject: "Business Tier — Pricing & Info", org: "Hotel / Resort" },
      government: { subject: "Government Tier — Pricing & Info", org: "Municipality / Government" },
    };
    setContactCtx(map[tierId]);
    setTimeout(scrollToContact, 80);
  };

  const segmentContact = (segId) => {
    const map = {
      families: { subject: "Family — Get Started", org: "Family / Consumer" },
      resorts: { subject: "Hotel / Resort Partnership", org: "Hotel / Resort" },
      cities: { subject: "Municipal Deployment Inquiry", org: "Municipality / Government" },
    };
    setContactCtx(map[segId]);
    setTimeout(scrollToContact, 80);
  };

  return (
    <div data-testid="landing-page">
      <Navbar />
      <main>
        <Hero onInvestor={scrollToInvestors} onWaitlist={scrollToWaitlist} />
        <Marquee />
        <Mission />
        <HowItWorks />
        <ProductTiers onContact={tierContact} />
        <Advantage />
        <Customers onLearnMore={segmentContact} />
        <Founders />
        <Waitlist />
        <InvestorInquiry />
        <Contact
          defaultSubject={contactCtx.subject}
          defaultOrg={contactCtx.org}
        />
      </main>
      <Footer />
    </div>
  );
}
