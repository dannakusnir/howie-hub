import type { FAQ } from "@/components/FAQSchema";

export type Talk = {
  seg: string;
  title: string;
  body: string;
  forWho: string;
};

export const TALKS: Talk[] = [
  {
    seg: "A",
    title: "Put It in Your Calendar",
    body: "The hiring executive at ESPN told a young Howie to call back in five years. He heard a date, not a no. Five years later he called. That roadblock turned into Super Bowls, WrestleMania and an Olympic gold medal through his lens. How to turn the no in front of you into fuel.",
    forWho: "Graduates, early career teams, sales teams",
  },
  {
    seg: "B",
    title: "AI Won't Save a Bad Production",
    body: "AI automates execution. It cannot buy you judgment. Generative AI guesses, agentic AI counts. Howie runs three businesses with an AI operator at his side, and he shows where the machine does the work and where he still calls the shot.",
    forWho: "Founders, leadership teams, media and tech audiences",
  },
  {
    seg: "C",
    title: "Do Your 5%",
    body: "Howie owns three businesses and is not allowed to touch the money in any of them. On purpose. The founder bottleneck, delegation that hands over ownership instead of tasks, and why being the smartest person in the room is a warning sign.",
    forWho: "Founders, owners, executive teams",
  },
  {
    seg: "D",
    title: "Operators Own Outcomes",
    body: "Preparation is invisible. Failure is public. What twenty-five years in live broadcast teach about chain of command, redundancy and staying calm when the show is already on air. Vendors provide equipment. Operators own the outcome.",
    forWho: "Event, communications and operations teams",
  },
];

export const FORMATS = [
  "Keynote",
  "Fireside chat",
  "Panel",
  "Commencement address",
  "Live webinar",
  "Podcast guest",
];

/** Self-hosted cut of the SAE commencement address (source: SAE's recording). */
export const SAE_CLIP = {
  src: "/speaking/sae-commencement-highlight.mp4",
  poster: "/speaking/sae-commencement-poster.jpg",
  captions: "/speaking/sae-commencement-highlight.en.vtt",
  name: "Howie Zales at SAE Institute: Put It in Your Calendar",
  description:
    "Howie Zales tells the SAE Institute class of 2026 how an ESPN executive told him to call back in five years, and how he turned that roadblock into twenty-five years of Super Bowls, WrestleMania and the Olympics.",
  duration: "PT1M20S",
  uploadDate: "2026-12-04",
};

export const SPEAKING_FAQS: FAQ[] = [
  {
    q: "What does Howie Zales speak about?",
    a: "Four talks, each built from twenty-five years behind a camera and three businesses he still runs: turning roadblocks into fuel (Put It in Your Calendar), AI and judgment (AI Won't Save a Bad Production), the founder bottleneck (Do Your 5%), and performing under live pressure (Operators Own Outcomes). Each one is shaped to the room.",
  },
  {
    q: "What formats does Howie do?",
    a: "Keynotes, fireside chats, panels, commencement addresses and live webinars. He also guests on podcasts and hosts his own show, Operator Mindset.",
  },
  {
    q: "Can I book Howie for an event outside of New York?",
    a: "Yes. He speaks nationally, and internationally for the right event. Travel is factored into the booking.",
  },
  {
    q: "Does Howie speak virtually?",
    a: "Yes. He has hosted live webinars for business owners, including Covered, Not Voided with Techmentum. Virtual keynotes and sessions are available.",
  },
  {
    q: "Who is Howie Zales?",
    a: "An Emmy Award-winning handheld sports camera operator with twenty-five years at the Super Bowl, the Olympics, WrestleMania and Sunday Night Football. He founded HJZ Productions in 2001, co-founded Viridity Entertainment Services in 2019, and hosts the Operator Mindset podcast.",
  },
  {
    q: "How do I book Howie to speak?",
    a: "Use the booking form on this page. Tell him the date, who is in the room, and what you want them to walk out with. Requests get a reply within a week if it is a fit.",
  },
];
