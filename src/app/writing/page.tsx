import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Hash, Linkedin } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Section, Eyebrow, SectionTitle } from "@/components/Section";
import { Pill } from "@/components/Pill";
import { Asterism } from "@/components/Asterism";
import { posts, postTopics, writingIntro } from "@/data/info";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Working notes on LLMs, RAG, MLOps, and building ML systems in production.",
};

export default function WritingPage() {
  const hasPosts = posts.length > 0;

  return (
    <>
      <section className="pt-16 pb-10 sm:pt-24">
        <Container>
          <Reveal>
            <Eyebrow>Writing</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-serif text-hero text-ink-950 max-w-3xl leading-tight">
              Working notes from building{" "}
              <span className="text-iris">ML in production.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base text-ink-600 leading-relaxed">
              {writingIntro.blurb}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href={writingIntro.linkedinFeed}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink-950 dark:bg-iris dark:text-ink-950 px-5 py-3 text-sm text-paper transition-colors hover:bg-iris hover:text-ink-950 dark:hover:bg-iris-deep"
              >
                <Linkedin size={16} />
                Follow on LinkedIn
                <ArrowUpRight size={16} />
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
                @ {writingIntro.linkedinHandle}
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <Container>
        <Asterism />
      </Container>

      {/* Posts — featured list, or a follow card when empty */}
      <Section tone="soft" id="posts">
        <Reveal>
          <Eyebrow>{hasPosts ? "Recent posts" : "Latest"}</Eyebrow>
          <SectionTitle>
            {hasPosts
              ? "Notes from the build."
              : "The feed lives on LinkedIn."}
          </SectionTitle>
        </Reveal>

        {hasPosts ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {posts.map((p, i) => (
              <Reveal key={p.title} delay={0.05 * i}>
                <Link
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-paper-card p-8 transition-all hover:border-iris/40 hover:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.1)]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-iris-deep dark:text-iris">
                    {p.date} · LinkedIn
                  </p>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-ink-950">
                    {p.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
                    {p.excerpt}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.topics.map((t) => (
                      <Pill key={t} tone="iris">
                        <Hash size={11} className="-ml-0.5 mr-1" />
                        {t}
                      </Pill>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.05}>
            <div className="mt-12 grid gap-6 rounded-3xl border border-ink-100 bg-paper-card p-10 sm:p-12 md:grid-cols-12 md:items-center">
              <div className="md:col-span-1 hidden md:flex md:justify-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-iris-wash text-iris-deep">
                  <BookOpen size={20} />
                </span>
              </div>
              <div className="md:col-span-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-iris-deep dark:text-iris">
                  Activity feed · LinkedIn
                </p>
                <p className="mt-3 font-serif text-xl text-ink-950 leading-snug">
                  I post on a slow cadence — short notes on what I&apos;m
                  learning shipping LLM and ML systems. The activity feed is the
                  best place to catch the latest.
                </p>
                <p className="mt-3 text-sm text-ink-600 leading-relaxed">
                  Pieces worth featuring will land here over time.
                </p>
              </div>
              <div className="md:col-span-3 md:justify-self-end">
                <Link
                  href={writingIntro.linkedinFeed}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-950 dark:bg-iris dark:text-ink-950 px-5 py-3 text-sm text-paper transition-colors hover:bg-iris hover:text-ink-950 dark:hover:bg-iris-deep"
                >
                  Open the feed
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </Section>

      <Container>
        <Asterism />
      </Container>

      {/* Topics */}
      <Section id="topics">
        <Reveal>
          <Eyebrow>What I write about</Eyebrow>
          <SectionTitle>
            The threads I keep coming back to.
          </SectionTitle>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {postTopics.map((t, i) => (
              <div
                key={t}
                className="group flex items-center gap-4 rounded-2xl border border-ink-100 bg-paper-card p-5 transition-colors hover:border-iris/30"
              >
                <span
                  aria-hidden
                  className="font-serif text-2xl text-iris/60 transition-colors group-hover:text-iris"
                >
                  ❋
                </span>
                <div>
                  <p className="font-serif text-base text-ink-950">{t}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                    Thread {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal>
          <div className="rounded-3xl border border-ink-100 bg-paper-card px-8 py-16 sm:px-16 sm:py-20 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-iris">
              Have a topic you want me to dig into?
            </p>
            <h2 className="mt-6 font-serif text-hero text-ink-950 leading-tight max-w-3xl mx-auto">
              Send the prompt — I keep a running list.
            </h2>
            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink-950 dark:bg-iris dark:text-ink-950 px-5 py-3 text-sm text-paper transition-colors hover:bg-iris hover:text-ink-950 dark:hover:bg-iris-deep"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
