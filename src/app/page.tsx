"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextAbout from '@/components/sections/about/TextAbout';
import { Edit, FileText, Lightbulb } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "How it Works",
          id: "#how-it-works",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="DSI"
      button={{
        text: "Submit Idea",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="DSI"
      description="Stop wasting money on bad business ideas. DSI uses AI to analyze your product idea and tells you if it will fail or succeed before you invest."
      buttons={[
        {
          text: "Submit Your Idea",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-architect-using-tablet-with-touch-screen-analyze-building-model-architectural-development-man-engineer-working-with-device-construction-layout-design_482257-39970.jpg?_wi=1",
          imageAlt: "DSI AI Platform Analytics Dashboard",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg",
          imageAlt: "AI Business Risk Evaluation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-concept-with-progress-close-up_23-2149151161.jpg",
          imageAlt: "Market Intelligence Metrics",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/executive-workspace-features-digital-dashboard-with-financial-charts_482257-123845.jpg",
          imageAlt: "AI Profitability Analysis",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-working-futuristic-office_23-2151003755.jpg",
          imageAlt: "Competitor Analysis Report",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/digital-dashboard_23-2151957114.jpg",
          imageAlt: "AI Decision Intelligence Suite",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Decision System Intelligence: The Future of Investment"
      buttons={[
        {
          text: "Learn How",
          href: "#how-it-works",
        },
      ]}
    />
  </div>

  <div id="how-it-works" data-section="how-it-works">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Submit your idea",
          description: "Upload your product vision, target market, and initial business model.",
          bentoComponent: "reveal-icon",
          icon: Edit,
          imageSrc: "http://img.b2bpic.net/free-photo/business-investor-analyzing-stock-market-trend-monitor-trading-capital-profit-exchange-investment-young-broker-investing-funds-using-financial-forex-market-sales-close-up-handheld-shot_482257-40948.jpg",
          imageAlt: "Business investor analyzing stock market trend on monitor, trading capital profit for exchange investment. Young broker investing funds, using financial forex market sales. Close up. Handheld shot.",
        },
        {
          title: "AI Analysis",
          description: "Our AI engine evaluates risk, market potential, and competition against real data.",
          bentoComponent: "reveal-icon",
          icon: Lightbulb,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-architect-using-tablet-with-touch-screen-analyze-building-model-architectural-development-man-engineer-working-with-device-construction-layout-design_482257-39970.jpg?_wi=2",
          imageAlt: "Business investor analyzing stock market trend on monitor, trading capital profit for exchange investment. Young broker investing funds, using financial forex market sales. Close up. Handheld shot.",
        },
        {
          title: "Structured Report",
          description: "Receive a McKinsey-style decision report with a clear GO / IMPROVE / NO-GO recommendation.",
          bentoComponent: "reveal-icon",
          icon: FileText,
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-confident-business-leader_1262-4808.jpg?_wi=1",
          imageAlt: "Business investor analyzing stock market trend on monitor, trading capital profit for exchange investment. Young broker investing funds, using financial forex market sales. Close up. Handheld shot.",
        },
      ]}
      title="How DSI Works"
      description="Simple, intelligent, objective."
    />
  </div>

  <div id="features" data-section="features">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "0-100",
          title: "AI Risk Score",
          description: "Quantified investment risk probability.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-leader-trader-searching-new-investment-solution_482257-116895.jpg",
        },
        {
          id: "m2",
          value: "0-100",
          title: "Market Potential",
          description: "Total addressable market and growth metrics.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-holding-futuristic-screen_23-2149126945.jpg",
        },
        {
          id: "m3",
          value: "0-100",
          title: "Profitability Index",
          description: "Projected margins and financial sustainability.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-skull_52683-125071.jpg",
        },
      ]}
      title="Core AI Engine Intelligence"
      description="Enterprise-grade metrics for your business vision."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          price: "€19",
          name: "Single Report",
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
          features: [
            "1 AI Idea Analysis",
            "SWOT Analysis",
            "Risk Score Included",
          ],
        },
        {
          id: "p2",
          price: "€29/mo",
          name: "Starter",
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
          features: [
            "5 Analyses/month",
            "All Scoring Metrics",
            "Trend Monitoring",
          ],
        },
        {
          id: "p3",
          price: "€99/mo",
          name: "Pro",
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
          features: [
            "Unlimited Analyses",
            "Priority Analysis Speed",
            "Custom Consulting Support",
          ],
        },
        {
          id: "p4",
          price: "€499/mo",
          name: "Enterprise",
          buttons: [
            {
              text: "Contact Sales",
              href: "#contact",
            },
          ],
          features: [
            "Team Access",
            "API Access",
            "Dedicated Analyst Support",
          ],
        },
      ]}
      title="Flexible Analysis Plans"
      description="Choose the level of intelligence that fits your project stage."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Jenkins",
          handle: "CEO, FinTechCorp",
          testimonial: "DSI saved us months of wasted effort by revealing critical market oversights.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-confident-business-leader_1262-4808.jpg?_wi=2",
        },
        {
          id: "t2",
          name: "Michael Chen",
          handle: "CTO, InnovateLab",
          testimonial: "The precision of the risk scoring is unparalleled. It's like having an internal McKinsey desk.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-grey-haired-female-ceo-smiling-content-experienced-beautiful-businesswoman-posing-office-room-business-company-appearance-expression-concept_74855-11905.jpg",
        },
        {
          id: "t3",
          name: "Elena Rodriguez",
          handle: "Founder, GrowthGen",
          testimonial: "DSI turned my intuition into an objective business case.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-businessman-with-crossed-arms_23-2148242733.jpg",
        },
        {
          id: "t4",
          name: "David Kim",
          handle: "VP, StartupXYZ",
          testimonial: "The most efficient way to validate a startup idea before spending real capital.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-confident-adult-business-leader_1262-4819.jpg",
        },
        {
          id: "t5",
          name: "Amanda Zhao",
          handle: "Product Manager, TechGiant",
          testimonial: "Highly recommended for any PM serious about avoiding sunk cost fallacy.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-giving-presentation-group-people-board-room_637285-9152.jpg",
        },
      ]}
      title="What Global Leaders Say"
      description="Trusted by visionary startups and corporations."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How accurate is the AI?",
          content: "Our models are trained on thousands of success/failure case studies and updated in real-time.",
        },
        {
          id: "f2",
          title: "Is my data secure?",
          content: "Security is paramount. All submitted ideas are encrypted and strictly confidential.",
        },
        {
          id: "f3",
          title: "Do I get real human insight?",
          content: "Pro and Enterprise plans include human analyst review alongside the AI report.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Start making smarter business decisions today. Submit your business idea for AI evaluation."
      buttons={[
        {
          text: "Submit Idea Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "How it Works",
              href: "#how-it-works",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="DSI"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
