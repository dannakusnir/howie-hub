import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import StageTalk from "@/components/speaking/StageTalk";
import TalkRundown from "@/components/speaking/TalkRundown";
import AsFeaturedOn from "@/components/AsFeaturedOn";
import FAQList from "@/components/FAQList";
import BookHowieForm from "@/components/BookHowieForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import FAQSchema from "@/components/FAQSchema";
import ServiceSchema from "@/components/ServiceSchema";
import { SAE_CLIP, SPEAKING_FAQS } from "@/content/speaking";

const DESCRIPTION =
  "Book Howie Zales, Emmy Award-winning sports camera operator and founder of HJZ Productions, for keynotes, panels, fireside chats and commencement addresses on the operator mindset, AI in business and performing under live pressure.";

const META_DESCRIPTION =
  "Book Emmy-winning sports camera operator Howie Zales for keynotes, panels and fireside chats on the operator mindset, AI in business and live pressure.";

export const metadata: Metadata = {
  title: "Keynote Speaker: Leadership, AI, Live Broadcast",
  description: META_DESCRIPTION,
  alternates: { canonical: "/speaking" },
  openGraph: {
    title: "Book Howie Zales to Speak",
    description: META_DESCRIPTION,
    url: "/speaking",
  },
};

export default function SpeakingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Speaking", href: "/speaking" },
        ]}
      />
      <FAQSchema faqs={SPEAKING_FAQS} />
      <ServiceSchema
        name="Keynote speaking by Howie Zales"
        serviceType="Keynote speaker"
        description={DESCRIPTION}
        path="/speaking"
        areaServed="United States"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: SAE_CLIP.name,
            description: SAE_CLIP.description,
            thumbnailUrl: `https://howiezales.com${SAE_CLIP.poster}`,
            contentUrl: `https://howiezales.com${SAE_CLIP.src}`,
            uploadDate: SAE_CLIP.uploadDate,
            duration: SAE_CLIP.duration,
            inLanguage: "en",
          }),
        }}
      />
      <ScrollProgress />
      <Header />
      <main className="relative">
        <PageHero
          scene="11"
          variant="speaking"
          kicker="Speaking · Keynotes, panels, fireside chats"
          title={"Bring an operator to your stage."}
          greenWords={["stage"]}
          subtitle="Howie Zales is an Emmy Award-winning sports camera operator. Twenty-five years at the Super Bowl, the Olympics and WrestleMania. He speaks on the operator mindset, AI in business, and what it takes to deliver when the show is already live."
        />
        <StageTalk />
        <TalkRundown />
        <AsFeaturedOn />
        <FAQList
          faqs={SPEAKING_FAQS}
          title="Before you book."
          greenWords={["book"]}
        />
        <BookHowieForm
          defaultIntent="speaking"
          title="Put Howie on your stage."
          greenWords={["stage"]}
          intro="Tell him the date, who is in the room, and what you want them to walk out with."
        />
      </main>
      <Footer />
    </>
  );
}
