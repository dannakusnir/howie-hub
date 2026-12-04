"use client";

import { motion } from "framer-motion";
import KineticHeadline from "../KineticHeadline";
import { FORMATS, TALKS } from "@/content/speaking";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Talks laid out as a show rundown: segment letter, slug, who it is for.
 * The segment letters are real rundown notation, not decoration.
 */
export default function TalkRundown() {
  return (
    <section
      id="talks"
      className="relative py-24 md:py-32 px-6 md:px-16 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
          <KineticHeadline
            className="lg:col-span-7 text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95]"
            greenWords={["rundown"]}
            as="h2"
          >
            {"The rundown."}
          </KineticHeadline>
          <p className="lg:col-span-5 text-lg text-text-dim leading-8">
            Four talks Howie gives, each one built from the field and shaped to
            the room. Pick one, or tell him the problem your audience is
            facing and he builds from there.
          </p>
        </div>

        <div className="border-t border-white/10">
          {/* Column header, desktop only: a rundown sheet has one */}
          <div
            aria-hidden="true"
            className="hidden md:grid grid-cols-12 gap-6 py-3 border-b border-white/10 font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim"
          >
            <span className="col-span-1">Seg</span>
            <span className="col-span-7">Talk</span>
            <span className="col-span-4">For</span>
          </div>

          <ol>
            {TALKS.map((t, i) => (
              <motion.li
                key={t.seg}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-8 md:py-10 border-b border-white/10"
              >
                <span className="md:col-span-1 font-mono text-sm text-green">
                  {t.seg}
                </span>
                <div className="md:col-span-7">
                  <h3 className="text-2xl md:text-3xl font-black tracking-[-0.02em] text-white mb-3 group-hover:text-green transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-base text-text-dim leading-7 max-w-[62ch]">
                    {t.body}
                  </p>
                </div>
                <p className="md:col-span-4 text-sm text-white/80 leading-6 md:pt-2">
                  <span className="md:hidden font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mr-2">
                    For
                  </span>
                  {t.forWho}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim shrink-0">
            Formats
          </span>
          <ul className="flex flex-wrap gap-2">
            {FORMATS.map((f) => (
              <li
                key={f}
                className="border border-white/12 rounded-full px-4 py-2 text-sm text-white/80"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
