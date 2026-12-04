import React from 'react';
import { Head as Helmet } from 'vite-react-ssg';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  KeyRound,
  Layers,
  Terminal,
  Video,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Reveal, Eyebrow } from '@/components/home/Reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// ============================================================================
// MASTERCLASS CONFIGURATION — Fill these values before publishing
// ============================================================================
const SELAR_LINK = 'https://selar.com/16xna396u6';
const EVENT_TIME = '[TIME + TIME ZONE]'; // e.g. '7:00 PM WAT / 2:00 PM EST'
const EVENT_DURATION = '[DURATION]'; // e.g. '2.5 Hours'
const REGISTRATION_DEADLINE = ''; // Optional: e.g. 'Friday, December 11, 2026'
const HERO_DASHBOARD_SCREENSHOT = ''; // Optional: path to your screenshot e.g. '/image/token-dashboard.png'

const MODULES = [
  {
    num: '01',
    title: 'The AI cost problem.',
    desc: 'Why AI bills hold builders back, and what 530M+ tokens a month means in practice.',
  },
  {
    num: '02',
    title: 'The free token stack.',
    desc: 'The free LLM APIs worth using, how to set them up, and how to configure your keys.',
  },
  {
    num: '03',
    title: 'The routing engine.',
    desc: 'Route work across models by speed, reliability and intelligence, so one limit never stops you.',
  },
  {
    num: '04',
    title: 'Plug it into your tools.',
    desc: 'Connect the stack to Cursor, Open Code and your Claude-based workflows.',
  },
  {
    num: '05',
    title: 'Build a 3D dashboard.',
    desc: 'A real project, built live on the free stack to prove the setup works.',
  },
  {
    num: '06',
    title: 'Fix it and ship it.',
    desc: 'Troubleshoot free tools, handle provider limit changes, and leave with the final resources.',
  },
];

const INCLUDED = [
  'The live masterclass, start to finish',
  'Replay access included',
  'The final resources shared in class',
];

const AUDIENCE = [
  'Developers',
  'Founders',
  'Freelancers',
  'Students',
  'Creators',
  'Product builders',
  'Anyone tired of AI bills',
];

const SESSION_DETAILS = [
  { label: 'Date', value: 'Saturday, December 12, 2026' },
  { label: 'Time', value: EVENT_TIME },
  { label: 'Length', value: EVENT_DURATION },
  { label: 'Format', value: 'Live online session' },
  { label: 'Joining details', value: 'Sent after you register' },
];

const FAQS = [
  {
    q: 'Is it really free?',
    a: 'The models and quotas used in class are free tiers, so running the setup costs you nothing. The class itself costs $25 / ₦25,000.',
  },
  {
    q: 'How many tokens will I get?',
    a: 'My own dashboard shows about 531 million monthly tokens across free-tier models. Your total depends on the providers you set up and their current limits.',
  },
  {
    q: 'What if a provider changes its limits?',
    a: 'Free tiers change. The last module shows you how to spot a change and re-route, so you are never stuck.',
  },
  {
    q: 'What do I need to join?',
    a: 'A computer, a stable internet connection, and free accounts with the providers we set up live.',
  },
  {
    q: 'Will there be a replay?',
    a: 'Yes. Your live seat includes replay access. The replay will be sold separately later at a higher price.',
  },
  {
    q: 'How do I register?',
    a: 'Click Reserve My Seat and pay on Selar. Joining details follow after payment.',
  },
];

const HERO_META = [
  { icon: CalendarDays, label: 'Date', value: 'Saturday, Dec 12' },
  { icon: Clock, label: 'Time', value: EVENT_TIME },
  { icon: Video, label: 'Format', value: 'Live online' },
];

const ROUTES = [
  { lane: 'Speed lane', detail: 'Low-latency coding', status: 'Auto' },
  { lane: 'Reasoning lane', detail: 'Deep, multi-file work', status: 'Auto' },
  { lane: 'Overflow', detail: 'Limit protection', status: 'Standby' },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground leading-[1.1] text-balance">
      {children}
    </h2>
  );
}

export default function AIBuilderAcademy() {
  return (
    <main className="academy-page min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary-foreground">
      <Helmet>
        <title>The Zero-Cost AI Stack Masterclass | AI Builder Academy</title>
        <meta
          name="description"
          content="Join the live masterclass on Saturday, Dec 12 and learn to set up 500M+ AI tokens a month on free-tier models. Reserve your seat for $25."
        />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href="https://www.bwtng.live/ai-builder-academy" />
        <meta property="og:url" content="https://www.bwtng.live/ai-builder-academy" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="The Zero-Cost AI Stack Masterclass | AI Builder Academy"
        />
        <meta
          property="og:description"
          content="Join the live masterclass on Saturday, Dec 12 and learn to set up 500M+ AI tokens a month on free-tier models. Reserve your seat for $25."
        />
        <meta
          property="og:image"
          content="https://www.bwtng.live/image/Gospel-ononwi.png"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="The Zero-Cost AI Stack Masterclass | AI Builder Academy"
        />
        <meta
          name="twitter:description"
          content="Join the live masterclass on Saturday, Dec 12 and learn to set up 500M+ AI tokens a month on free-tier models. Reserve your seat for $25."
        />
        <meta
          name="twitter:image"
          content="https://www.bwtng.live/image/Gospel-ononwi.png"
        />
      </Helmet>

      <Header />

      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div
          aria-hidden="true"
          className="academy-hero-light pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[linear-gradient(to_right,hsl(var(--foreground)/0.035)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.035)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_60%_10%,#000,transparent_100%)]"
        />

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Copy */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="mb-7 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  <span className="h-px w-7 bg-primary" aria-hidden="true" />
                  Live masterclass · Dec 12
                </p>

                <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-[4.15rem] text-balance">
                  Stop paying for AI.{' '}
                  <span className="block text-primary">Start stacking it.</span>
                </h1>

                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Learn to set up over 500 million AI tokens a month on free-tier and open-source
                  models. One live session, built on screen, step by step. No subscription required.
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <dl className="my-8 flex flex-wrap gap-x-10 gap-y-5 border-y border-border/70 py-5">
                  {HERO_META.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-2.5">
                      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/80" aria-hidden="true" />
                      <div>
                        <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          {label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
                  <Button
                    asChild
                    size="lg"
                    className="group h-12 rounded-full bg-primary px-8 font-semibold text-primary-foreground shadow-lg shadow-primary/20"
                  >
                    <a href={SELAR_LINK} target="_blank" rel="noopener noreferrer">
                      Reserve my seat — $25 / ₦25,000
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Button>
                  <a
                    href="#curriculum"
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  >
                    See what you&apos;ll learn
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>

                <p className="mt-5 text-xs text-muted-foreground">
                  The stack I run myself: 530.3M of 531M tokens left this month — $0 in API spend.
                </p>
              </Reveal>
            </div>

            {/* Quota panel */}
            <Reveal delay={0.14} className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-md">
                <div
                  aria-hidden="true"
                  className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl"
                />

                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A101C] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)]">
                  {HERO_DASHBOARD_SCREENSHOT ? (
                    <img
                      src={HERO_DASHBOARD_SCREENSHOT}
                      alt="Zero-Cost AI Stack token quota dashboard showing 530.3M remaining of a 531M monthly budget"
                      className="block h-auto w-full object-cover"
                    />
                  ) : (
                    <div className="p-6 sm:p-7">
                      <div className="mb-7 flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                          Monthly budget
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          0% markup
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-5xl font-bold tracking-tight text-white tabular-nums">
                          530.3M
                        </span>
                        <span className="text-sm text-slate-500">tokens</span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-500">
                        remaining of 531M · free-tier models
                      </p>

                      <div className="mt-5 mb-8 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-primary"
                          style={{ width: '99.8%' }}
                        />
                      </div>

                      <div className="border-t border-white/[0.07]">
                        {ROUTES.map((row) => (
                          <div
                            key={row.lane}
                            className="flex items-center justify-between gap-4 border-b border-white/[0.07] py-3 last:border-b-0"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70"
                                aria-hidden="true"
                              />
                              <span className="truncate text-sm text-slate-200">{row.lane}</span>
                              <span className="hidden truncate text-[11px] text-slate-500 sm:inline">
                                {row.detail}
                              </span>
                            </div>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                              {row.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
                  Cursor · Open Code · Claude workflows
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- CURRICULUM ---------------- */}
      <section id="curriculum" className="border-t border-border/60 py-20 sm:py-28 scroll-mt-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>What we cover</Eyebrow>
                <SectionHeading>
                  Six modules.
                  <br />
                  One live build.
                </SectionHeading>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Nothing theoretical. Every module runs on screen, in one continuous build you can
                  follow along with.
                </p>

                <ul className="mt-8 space-y-3">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={SELAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Reserve my seat
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="border-y border-border/70">
                {MODULES.map((mod) => (
                  <li
                    key={mod.num}
                    className="group grid grid-cols-[2.25rem_1fr] gap-x-5 border-b border-border/70 py-6 last:border-b-0 sm:gap-x-7 sm:py-7"
                  >
                    <span className="pt-0.5 font-mono text-xs tabular-nums text-muted-foreground/70">
                      {mod.num}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground sm:text-lg">
                        {mod.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                        {mod.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/[0.04] px-5 py-4">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">End-of-class bonus:</span> a short
                  look at the AI mastermind community and what comes next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- INSTRUCTOR + AUDIENCE ---------------- */}
      <section className="border-t border-border/60 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-sm lg:mx-0">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[1.75rem] border border-primary/15"
                />
                <img
                  src="/image/Gospel-ononwi.png"
                  alt="Gospel Ononwi, Software Engineer, AI Product Builder and Founder of Bluewaves Technology"
                  loading="lazy"
                  className="relative aspect-[4/5] w-full rounded-3xl border border-border/70 object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <Eyebrow>Your instructor</Eyebrow>
              <SectionHeading>Gospel Ononwi</SectionHeading>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-primary sm:text-sm">
                Software engineer · AI product builder · Founder, Bluewaves Technology
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Gospel builds web apps, AI solutions and business software with React, Node.js,
                Firebase and AI coding tools, and is the author of <em>Ship It Right</em>. He runs
                this exact stack every month and teaches it the way he builds: on screen, step by
                step.
              </p>

              <div className="mt-10 border-t border-border/70 pt-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Who this is for
                </p>
                <ul className="mt-3 flex max-w-xl flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-relaxed text-foreground sm:text-base">
                  {AUDIENCE.map((group, idx) => (
                    <li key={group} className="flex items-center gap-3 whitespace-nowrap">
                      {group}
                      {idx < AUDIENCE.length - 1 && (
                        <span className="text-primary/60" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- RESERVE ---------------- */}
      <section id="reserve" className="border-t border-border/60 py-20 sm:py-28 scroll-mt-24">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
          <div className="mb-10 max-w-xl sm:mb-12">
            <Eyebrow>Reserve your seat</Eyebrow>
            <SectionHeading>One seat. One live build.</SectionHeading>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Everything you need to walk away with a working zero-cost AI stack.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="grid md:grid-cols-2">
              {/* Session details */}
              <div className="p-7 sm:p-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Session details
                </p>
                <dl className="mt-3 divide-y divide-border/70">
                  {SESSION_DETAILS.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-5 py-4">
                      <dt className="text-sm text-muted-foreground">{row.label}</dt>
                      <dd className="text-right text-sm font-medium text-foreground">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border/70 bg-background/40 px-4 py-3">
                  <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Works with the tools you already use. Bring your laptop and a stable connection.
                  </p>
                </div>
              </div>

              {/* Price + CTA */}
              <div className="flex flex-col justify-between border-t border-border bg-primary/[0.035] p-7 sm:p-10 md:border-l md:border-t-0">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-4xl font-bold tracking-tight text-foreground">
                      $25
                    </span>
                    <span className="text-sm text-muted-foreground">/ ₦25,000</span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    One-time payment · Live seat
                  </p>

                  <ul className="mt-7 space-y-3">
                    {INCLUDED.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                        <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    asChild
                    size="lg"
                    className="group h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/20"
                  >
                    <a href={SELAR_LINK} target="_blank" rel="noopener noreferrer">
                      Reserve my seat
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Button>
                  <p className="mt-3.5 text-xs leading-relaxed text-muted-foreground">
                    After the live session, the replay is sold separately at a higher price. Live
                    seats get it included.
                  </p>
                  {REGISTRATION_DEADLINE && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Registration closes {REGISTRATION_DEADLINE}.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section id="faq" className="border-t border-border/60 py-20 sm:py-28 scroll-mt-24">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>Questions</Eyebrow>
              <SectionHeading>Before you join.</SectionHeading>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Still unsure? Pay on Selar and your joining details follow straight after.
              </p>
            </div>

            <div className="lg:col-span-8">
              <Accordion type="single" collapsible className="border-t border-border/70">
                {FAQS.map((item, idx) => (
                  <AccordionItem
                    key={item.q}
                    value={`faq-${idx}`}
                    className="border-b border-border/70"
                  >
                    <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CLOSING CTA ---------------- */}
      <section className="border-t border-border/60 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-6">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                Saturday, December 12
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Your seat is one click away.
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Reserve your seat and build your zero-cost AI stack with me.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="group h-12 shrink-0 rounded-full bg-primary px-8 font-semibold text-primary-foreground shadow-lg shadow-primary/20"
            >
              <a href={SELAR_LINK} target="_blank" rel="noopener noreferrer">
                Reserve my seat
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
