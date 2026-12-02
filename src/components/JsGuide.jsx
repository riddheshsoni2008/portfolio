import { BookOpen, Download } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { jsGuide } from "@/data/site";

export default function JsGuide({ standalone = false }) {
  const actions = (
    <div className="mt-6 flex flex-col sm:flex-row gap-3">
      <a href={jsGuide.href} target="_blank" rel="noopener" className="btn btn-primary">
        <BookOpen size={18} /> PDF kholo
      </a>
      <a href={jsGuide.href} download={jsGuide.fileName} className="btn btn-ghost">
        <Download size={18} /> Download
      </a>
    </div>
  );

  return (
    <section id="js-guide" className={standalone ? "py-10 md:py-20" : "section"}>
      <div className="container-page">
        {!standalone && (
          <SectionHeader
            number="06"
            label="Free Guide"
            title="JavaScript, zero se."
            subtitle="Instagram pe JS Series follow kar rahe ho? Yeh free beginner guide tumhare liye hai."
          />
        )}

        <Reveal className="card grid gap-8 p-6 md:p-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12 items-center">
          <a
            href={jsGuide.href}
            target="_blank"
            rel="noopener"
            className={`block mx-auto w-full md:max-w-none ${standalone ? "max-w-[150px]" : "max-w-[240px]"}`}
          >
            <img
              src={jsGuide.cover}
              alt="JavaScript Fundamentals guide cover"
              className="w-full rounded-xl border border-[var(--color-line)] shadow-[0_0_40px_rgba(94,234,212,0.12)] transition-transform duration-300 hover:-translate-y-1"
            />
          </a>

          <div>
            <p className="eyebrow">JS Series · Free PDF</p>
            <h3 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-text)]">
              JavaScript Fundamentals
            </h3>
            <p className="mt-3 text-[var(--color-muted)] leading-relaxed">
              Simple Hinglish mein, har concept ke saath code. Reel pe{" "}
              <span className="font-semibold text-[var(--color-amber)]">&quot;JS&quot;</span> comment kiya?
              Yeh tumhari guide hai.
            </p>

            {standalone && actions}

            <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2 font-mono text-sm text-[var(--color-muted)]">
              {jsGuide.chapters.map((chapter, i) => (
                <li key={chapter} className="flex gap-2">
                  <span className="text-[var(--color-mint)]">{String(i + 1).padStart(2, "0")}</span>
                  {chapter}
                </li>
              ))}
            </ul>

            {!standalone && actions}
            <p className="mt-4 text-xs text-[var(--color-muted)]">{jsGuide.meta}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
