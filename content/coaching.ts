import type { FAQ } from "@/components/FAQSchema";

export type Track = {
  id: "founders" | "teams";
  label: string;
  title: string;
  problem: string;
  work: string[];
};

export const TRACKS: Track[] = [
  {
    id: "founders",
    label: "One to one",
    title: "Founders and operators.",
    problem:
      "You built the thing. That is exactly why it cannot scale past you. Every decision passes through you. Every problem escalates to you.",
    work: [
      "Find your 5%, the work only you should own",
      "Hand off ownership, not tasks",
      "Build an AI operating system that gives your time back",
      "Stop saying yes to the wrong things",
    ],
  },
  {
    id: "teams",
    label: "For your organization",
    title: "Leadership teams.",
    problem:
      "Your people are good. The handoffs are where it breaks. Who owns what, who makes the call when something goes wrong, and what the standard is when nobody is watching.",
    work: [
      "A clear chain of command and escalation",
      "Standards your team runs on, not posters on a wall",
      "Preparation that makes the live moment calm",
      "Action items for the whole team after every session",
    ],
  },
];

export const AFTER_EVERY_SESSION = [
  {
    title: "A summary written for you",
    body: "What you said, what Howie heard, and what it means for your next two weeks. Not a chapter from a workbook.",
  },
  {
    title: "Your action items",
    body: "The specific moves to make before the next call, so you never start a session wondering where you left off.",
  },
  {
    title: "A checklist for next time",
    body: "What to bring, what to test, what to decide before you are back on Zoom.",
  },
  {
    title: "The session slides",
    body: "A short deck from every session, so the thinking does not live only in your notes.",
  },
];

export const COACHING_FAQS: FAQ[] = [
  {
    q: "Who is Howie Zales coaching for?",
    a: "Founders, owners and operators who have become the bottleneck in their own business, and leadership teams that want cleaner execution. You do not need to work in broadcast.",
  },
  {
    q: "How does the coaching program work?",
    a: "Twelve 30-minute sessions on Zoom, every other week, over six months. Howie blocks a full hour for each one: thirty minutes with you, the rest building your follow-up. After every session you get a written summary, your action items, a checklist for next time and the session slides.",
  },
  {
    q: "Is it one to one or for teams?",
    a: "Both. Founders and operators work with Howie one to one. Organizations can bring a leadership team or a department into the same program, and the whole team gets the follow-up after every session.",
  },
  {
    q: "How much does coaching with Howie cost?",
    a: "It depends on the track and the size of the team. Apply with the form on this page and Howie will come back to you with the details if it is a fit.",
  },
  {
    q: "Is the coaching online?",
    a: "Yes. Sessions run on Zoom, so you can work with Howie from anywhere.",
  },
  {
    q: "What happens after I apply?",
    a: "Howie reads every application himself. If it is a fit, you will hear back within a week.",
  },
];
