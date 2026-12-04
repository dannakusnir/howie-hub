"use client";

import { motion } from "framer-motion";
import KineticHeadline from "../KineticHeadline";
import { SAE_CLIP } from "@/content/speaking";

const EASE = [0.16, 1, 0.3, 1] as const;

/** The SAE Institute commencement address: an 80 second cut of the ESPN story. */
export default function StageTalk() {
  return (
    <section
      id="on-stage"
      className="relative py-24 md:py-32 px-6 md:px-16 border-t border-white/5 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.figure
          initial={{ opacity: 0, clipPath: "inset(8% 8% 8% 8% round 16px)" }}
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="lg:col-span-7 relative bg-[#080808] border border-green/25 rounded-2xl p-4 md:p-6"
        >
          {/* Viewfinder corners */}
          <span aria-hidden="true" className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-green" />
          <span aria-hidden="true" className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-green" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-green" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-green" />

          <div className="flex items-center justify-between px-3 pt-2 pb-4 font-mono text-[10px] tracking-[0.3em] uppercase">
            <span className="flex items-center gap-2 text-white/70">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              Rec
            </span>
            <span className="text-text-dim text-right">
              <span className="hidden sm:inline">SAE Institute · </span>Class of 2026
            </span>
          </div>

          <video
            className="w-full aspect-video rounded-lg bg-black"
            controls
            playsInline
            preload="metadata"
            poster={SAE_CLIP.poster}
            aria-label="Howie Zales delivering the commencement address at SAE Institute"
          >
            <source src={SAE_CLIP.src} type="video/mp4" />
            <track
              kind="captions"
              src={SAE_CLIP.captions}
              srcLang="en"
              label="English"
              default
            />
          </video>

          <figcaption className="px-3 pt-6 pb-3">
            <p className="text-xl md:text-2xl font-black tracking-[-0.02em] leading-snug text-white text-balance mb-2">
              &ldquo;<span className="text-green">I heard a date.</span>{" "}
              I put it
              in my calendar. Five years later, I called her back.&rdquo;
            </p>
            <span className="text-sm text-text-dim">
              Howie Zales, commencement address, SAE Institute
            </span>
          </figcaption>
        </motion.figure>

        <div className="lg:col-span-5">
          <KineticHeadline
            className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95] mb-8"
            greenWords={["fuel"]}
            as="h2"
          >
            {"Roadblocks are fuel."}
          </KineticHeadline>
          <div className="space-y-5 text-lg text-text-dim leading-8 max-w-[60ch]">
            <p>
              When SAE Institute asked Howie to address its graduating class,
              he did not bring a resume. He brought the phone call that almost
              ended his career before it started, and the twenty-five years of
              Super Bowls, WrestleMania and an Olympic gold medal through his
              lens that came after it.
            </p>
            <p>
              Then he took on the question every graduate in the room was
              carrying: is AI going to take my job before I even get one? His
              answer: build your operating system. Play with every tool until
              it is an extension of you.
            </p>
            <p className="text-white">
              That is the shape of every Howie talk. A real story from the
              field, then what your audience does with it on Monday.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
