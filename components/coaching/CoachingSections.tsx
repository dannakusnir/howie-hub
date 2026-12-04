"use client";

import { motion } from "framer-motion";
import KineticHeadline from "../KineticHeadline";
import { AFTER_EVERY_SESSION, TRACKS } from "@/content/coaching";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Why this coaching is different: full attention, said in Howie's words. */
export function CoachingWhy() {
  return (
    <section
      id="why"
      className="relative py-24 md:py-36 px-6 md:px-16 border-t border-white/5 overflow-hidden"
    >
      <div className="relative max-w-5xl mx-auto">
        <motion.blockquote
          initial={{ opacity: 0, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: EASE }}
          className="text-3xl md:text-6xl font-black tracking-[-0.03em] leading-[1.02] text-white text-balance mb-12"
        >
          &ldquo;Every coach I ever had was doing something else while talking
          to me.&rdquo;
        </motion.blockquote>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 text-lg leading-8">
          <p className="text-text-dim">
            So Howie blocks a full hour for every session. Thirty minutes on the
            call with you. The rest of the hour goes into your follow-up,
            written for what you actually said.
          </p>
          <p className="text-text-dim">
            It is the same habit that got him through twenty-five years in the
            truck:{" "}
            <span className="text-white">
              watch tape, get in early, ask the stupid question, and follow the
              people who are three plays ahead.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** The two ways in: one to one, or a program for a leadership team. */
export function CoachingTracks() {
  return (
    <section
      id="tracks"
      className="relative py-24 md:py-32 px-6 md:px-16 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <KineticHeadline
          className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95] mb-14 max-w-3xl"
          greenWords={["in"]}
          as="h2"
        >
          {"Two ways in."}
        </KineticHeadline>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-white/10 lg:divide-x divide-white/10">
          {TRACKS.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              className={`py-10 ${i === 0 ? "lg:pr-14" : "lg:pl-14 border-t border-white/10 lg:border-t-0"}`}
            >
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-green mb-5">
                {t.label}
              </p>
              <h3 className="text-3xl md:text-4xl font-black tracking-[-0.02em] text-white mb-5">
                {t.title}
              </h3>
              <p className="text-lg text-text-dim leading-8 mb-8 max-w-[52ch]">
                {t.problem}
              </p>
              <p className="text-sm text-white/60 mb-4">What you work on</p>
              <ul className="space-y-3">
                {t.work.map((w) => (
                  <li key={w} className="flex items-start gap-4 text-white">
                    <span
                      aria-hidden="true"
                      className="mt-[11px] w-3 h-px bg-green shrink-0"
                    />
                    <span className="leading-7">{w}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Cadence and what lands after every session. */
export function CoachingRhythm() {
  return (
    <section
      id="how-it-runs"
      className="relative py-24 md:py-32 px-6 md:px-16 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(0,255,136,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <KineticHeadline
            className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95] mb-8"
            greenWords={["runs"]}
            as="h2"
          >
            {"How it runs."}
          </KineticHeadline>
          <p className="text-lg text-text-dim leading-8 max-w-[48ch]">
            Twelve sessions over six months. Thirty minutes on Zoom, every other
            week. Built around the decisions in front of you right now, not a
            curriculum somebody wrote for someone else.
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm text-white/60 mb-6">After every session, you get</p>
          <ol className="border-t border-white/10">
            {AFTER_EVERY_SESSION.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                className="grid grid-cols-[2.5rem_1fr] gap-4 py-6 border-b border-white/10"
              >
                <span className="font-mono text-sm text-green tabular-nums pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-black tracking-tight text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-text-dim leading-7">{item.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
