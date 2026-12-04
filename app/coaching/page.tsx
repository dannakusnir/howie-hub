import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import {
  CoachingRhythm,
  CoachingTracks,
  CoachingWhy,
} from "@/components/coaching/CoachingSections";
import FAQList from "@/components/FAQList";
import BookHowieForm from "@/components/BookHowieForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FAQSchema from "@/components/FAQSchema";
import ServiceSchema from "@/components/ServiceSchema";
import { COACHING_FAQS } from "@/content/coaching";

const DESCRIPTION =
  "Business coaching with Howie Zales for founders, operators and leadership teams. Twelve sessions over six months on Zoom, with a written summary, action items and a checklist after every call.";

const META_DESCRIPTION =
  "Business coaching with Howie Zales for founders and leadership teams. Twelve sessions on Zoom, with a summary and action items after every call.";

export const metadata: Metadata = {
  title: "Business Coaching for Founders and Teams",
  description: META_DESCRIPTION,
  alternates: { canonical: "/coaching" },
  openGraph: {
    title: "Coaching with Howie Zales",
    description: META_DESCRIPTION,
    url: "/coaching",
  },
};

export default function CoachingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Coaching", href: "/coaching" },
        ]}
      />
      <FAQSchema faqs={COACHING_FAQS} />
      <ServiceSchema
        name="Operator coaching with Howie Zales"
        serviceType="Business coaching"
        description={DESCRIPTION}
        path="/coaching"
        areaServed="Online"
      />
      <ScrollProgress />
      <Header />
      <main className="relative">
        <PageHero
          scene="12"
          variant="coaching"
          kicker="Coaching · Founders, operators, teams"
          title={"Stop being the bottleneck."}
          greenWords={["bottleneck"]}
          subtitle="Business coaching with Howie Zales for founders, operators and leadership teams. Twelve sessions over six months, built around the decisions in front of you right now."
        />
        <CoachingWhy />
        <CoachingTracks />
        <CoachingRhythm />
        <FAQList
          faqs={COACHING_FAQS}
          title="Before you apply."
          greenWords={["apply"]}
        />
        <BookHowieForm
          defaultIntent="coaching"
          title="Tell Howie where you are stuck."
          greenWords={["stuck"]}
          intro="He reads every application himself. One to one or for your team, start here."
        />
      </main>
      <Footer />
    </>
  );
}
