import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Section, Eyebrow, SectionTitle } from "@/components/Section";
import { PhotoCard } from "@/components/PhotoCard";
import { HeroOrbit } from "@/components/HeroOrbit";
import { profile, education, techStack } from "@/data/info";

export const metadata: Metadata = {
  title: "About",
  description: profile.about[0],
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-16 pb-10 sm:pt-24">
        <Container>
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            {/* Left column */}
            <div className="md:col-span-7">
              <Reveal>
                <Eyebrow>About</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="font-serif text-hero text-ink-950 leading-tight">
                  I&apos;m an AI/ML engineer who likes the messy parts most
                  people skip past.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-2xl font-serif text-lg italic leading-relaxed text-ink-700">
                  Currently at project44, building real-time logistics
                  intelligence — delay prediction, exception classification,
                  and the streaming Spark pipelines beneath it. Before
                  logistics, four years across e-commerce and supply chain
                  forecasting. I&apos;m happiest in the gap between a model
                  and the data feeding it.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="mt-12 grid gap-6 sm:grid-cols-3 sm:gap-8">
                  <div className="border-l-2 border-iris pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
                      Now
                    </dt>
                    <dd className="mt-2 font-serif text-base leading-tight text-ink-900">
                      {profile.title}
                      <span className="block text-sm text-ink-600">
                        {profile.company}
                      </span>
                    </dd>
                  </div>
                  <div className="border-l-2 border-iris/40 pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
                      Location
                    </dt>
                    <dd className="mt-2 font-serif text-base leading-tight text-ink-900">
                      {profile.location}
                      <span className="block text-sm text-ink-600">
                        remote-first
                      </span>
                    </dd>
                  </div>
                  <div className="border-l-2 border-iris/40 pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
                      Focus
                    </dt>
                    <dd className="mt-2 font-serif text-base leading-tight text-ink-900">
                      AI/ML · LLM systems
                      <span className="block text-sm text-ink-600">
                        RAG · NLP · MLOps · Data
                      </span>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            {/* Right column — skills orbit */}
            <div className="md:col-span-5">
              <Reveal delay={0.2}>
                <HeroOrbit />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7 space-y-6 font-serif text-lg text-ink-800 leading-relaxed">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="md:col-span-5 md:sticky md:top-28">
            <Reveal delay={0.1}>
              <PhotoCard variant="portrait" />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Tools of the trade */}
      <Section tone="soft" id="skills">
        <Reveal>
          <Eyebrow>Tools of the trade</Eyebrow>
          <SectionTitle>The stack I reach for first.</SectionTitle>
        </Reveal>

        <div className="mt-12 border-y border-ink-100">
          {techStack.map((row, i) => (
            <Reveal key={row.category} delay={0.04 * i}>
              <article
                className={`grid gap-6 py-9 md:grid-cols-12 md:items-baseline ${
                  i !== 0 ? "border-t border-ink-100" : ""
                }`}
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em]">
                    <span className="text-ink-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="mx-2 text-ink-300">/</span>
                    <span className="text-iris-deep dark:text-iris">{row.era}</span>
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight text-ink-950 sm:text-[1.75rem]">
                    {row.category}
                  </h3>
                  <p className="mt-2 max-w-xs font-serif text-xs italic text-ink-500">
                    {row.tagline}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-serif text-base leading-relaxed text-ink-800">
                    {row.tools.map((t, idx) => (
                      <span key={t.name + idx} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden className="text-ink-300">·</span>}
                        <span>{t.name}</span>
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education">
        <Reveal>
          <Eyebrow>Education</Eyebrow>
          <SectionTitle>Where I learned the fundamentals.</SectionTitle>
        </Reveal>

        <div className="mt-12 border-y border-ink-100">
          {education.map((e, i) => (
            <Reveal key={e.institution} delay={0.05 * i}>
              <article
                className={`grid gap-6 py-10 md:grid-cols-12 md:items-start ${
                  i !== 0 ? "border-t border-ink-100" : ""
                }`}
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-iris-deep dark:text-iris">
                    {e.dates}
                  </p>
                  <p className="mt-3 text-sm text-ink-600">{e.location}</p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="font-serif text-2xl leading-tight text-ink-950 sm:text-[1.75rem]">
                    {e.institution}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-serif text-base text-ink-700">{e.degree}</p>
                    {e.specialization && (
                      <p className="text-sm italic text-ink-500">· {e.specialization}</p>
                    )}
                  </div>
                  {e.grade && (
                    <p className="mt-4 inline-flex items-center rounded-full border border-iris/30 bg-iris-wash px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-iris-deep dark:bg-iris/15 dark:text-iris">
                      {e.grade}
                    </p>
                  )}

                  {e.description && (
                    <p className="mt-5 max-w-prose font-serif text-sm italic leading-relaxed text-ink-600">
                      {e.description}
                    </p>
                  )}

                  {e.skills && e.skills.length > 0 && (
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-500">
                      <span className="text-ink-400">Skills</span>
                      <span aria-hidden className="mx-2 text-ink-300">·</span>
                      {e.skills.map((s, idx) => (
                        <span key={s}>
                          {idx > 0 && (
                            <span aria-hidden className="mx-2 text-ink-300">·</span>
                          )}
                          <span className={s.startsWith("+") ? "text-ink-400" : "text-ink-700"}>
                            {s}
                          </span>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12">
            <Link href="/contact" className="link-underline text-iris-deep text-sm">
              Want to chat? Get in touch →
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
