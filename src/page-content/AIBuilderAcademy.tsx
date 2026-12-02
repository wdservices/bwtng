import React from 'react';
import { motion } from 'framer-motion';
import { Head as Helmet } from 'vite-react-ssg';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Cpu,
  GitBranch,
  KeyRound,
  Layers,
  MonitorPlay,
  PlayCircle,
  Terminal,
  Video,
  Wrench,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// ============================================================================
// MASTERCLASS CONFIGURATION — Fill these values before publishing
// ============================================================================
const SELAR_LINK = 'https://selar.co/'; // [SELAR LINK] — Replace with your Selar product URL
const EVENT_TIME = '[TIME + TIME ZONE]'; // e.g. '7:00 PM WAT / 2:00 PM EST'
const EVENT_DURATION = '[DURATION]'; // e.g. '2.5 Hours'
const REGISTRATION_DEADLINE = ''; // Optional: e.g. 'Friday, December 11, 2026'
const HERO_DASHBOARD_SCREENSHOT = ''; // Optional: path to your screenshot e.g. '/image/token-dashboard.png'

const WHAT_YOU_GET = [
  {
    num: '01',
    icon: MonitorPlay,
    title: 'Live walkthrough.',
    desc: 'Watch the full setup built on screen, then follow along.',
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'The free token stack.',
    desc: 'Which free providers to use and how to configure your keys.',
  },
  {
    num: '03',
    icon: GitBranch,
    title: 'Smart routing.',
    desc: 'Spread work across models by speed, reliability and intelligence, so one limit never stops you.',
  },
  {
    num: '04',
    icon: Terminal,
    title: 'Works with your tools.',
    desc: 'Plug the stack into Cursor, Open Code and your other AI coding tools.',
  },
  {
    num: '05',
    icon: Layers,
    title: 'A real project.',
    desc: 'Build a 3D dashboard live to prove the stack works.',
  },
  {
    num: '06',
    icon: PlayCircle,
    title: 'Replay access.',
    desc: 'Rewatch the session any time.',
  },
];

const CURRICULUM = [
  {
    num: '01',
    icon: Cpu,
    title: 'The AI Cost Problem.',
    desc: 'Why AI bills hold builders back, and what 530M+ tokens a month means in practice.',
  },
  {
    num: '02',
    icon: KeyRound,
    title: 'The Free Token Stack.',
    desc: 'Free LLM APIs, how to set them up, and how to configure your API keys.',
  },
  {
    num: '03',
    icon: GitBranch,
    title: 'The Routing Engine.',
    desc: 'Map advanced AI engines and route work by speed, reliability and intelligence.',
  },
  {
    num: '04',
    icon: Terminal,
    title: 'Plug It Into Your Tools.',
    desc: 'Connect the stack to your AI tools, including Claude-based workflows, and explore Open Code.',
  },
  {
    num: '05',
    icon: Layers,
    title: 'Build Project: 3D Dashboard.',
    desc: 'Build a working 3D dashboard live on the free stack.',
  },
  {
    num: '06',
    icon: Wrench,
    title: 'Fix It and Ship It.',
    desc: 'Troubleshoot free tools, handle provider limit changes, and get the final resources.',
  },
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

const SEAT_INCLUDES = [
  'The live masterclass',
  'Replay access',
  'The final resources shared in class',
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

export default function AIBuilderAcademy() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-emerald-500/20 selection:text-emerald-200">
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

      {/* 1. HERO */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[520px] pointer-events-none opacity-45"
          style={{
            background:
              'radial-gradient(60% 60% at 75% 15%, rgba(16, 185, 129, 0.14), transparent 70%), radial-gradient(50% 50% at 15% 20%, rgba(37, 99, 235, 0.18), transparent 70%)',
          }}
        />

        <div className="container relative mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Headline & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-emerald-400 mb-5">
                <span className="h-2 w-2 bg-emerald-400 rotate-45 inline-block" aria-hidden="true" />
                Live Masterclass · Saturday, Dec 12
              </p>

              <h1 className="font-display font-bold tracking-tight text-foreground text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] mb-6">
                Stop Paying for AI.{' '}
                <span className="bg-gradient-to-r from-emerald-300 via-primary to-blue-300 bg-clip-text text-transparent">
                  Start Stacking It.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-7">
                Join the live Zero-Cost AI Stack Masterclass and learn how to set up over 500
                million AI tokens a month using free-tier and open-source models. No subscription.
                Step by step, on screen.
              </p>

              {/* Details row (hairline editorial metadata, zero pills) */}
              <div className="border-y border-white/10 py-3.5 mb-8 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-1.5 text-white font-medium">
                  <Video className="w-3.5 h-3.5 text-emerald-400" />
                  Live online
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-primary" />
                  Saturday, December 12
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  {EVENT_TIME}
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>{EVENT_DURATION}</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-emerald-300 font-medium">Replay access included</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-5">
                <a
                  href={SELAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[3.25rem] px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm sm:text-base transition-all shadow-[0_10px_30px_-8px_rgba(16,185,129,0.55)]"
                >
                  <span>Reserve My Seat — $25 / ₦25,000</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href="#what-youll-learn"
                  className="inline-flex items-center justify-center gap-2 min-h-[3.25rem] px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/25 text-slate-100 font-semibold text-sm sm:text-base transition-all"
                >
                  See What You&apos;ll Learn
                </a>
              </div>

              <p className="text-sm text-slate-400">
                <span className="text-slate-200 font-medium">My own dashboard:</span> 530.3M tokens
                remaining of a 531M monthly budget.
              </p>
            </motion.div>

            {/* Right column: Dashboard screenshot beside the headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border border-white/15 bg-[#0B1222] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] overflow-hidden">
                {HERO_DASHBOARD_SCREENSHOT ? (
                  <img
                    src={HERO_DASHBOARD_SCREENSHOT}
                    alt="Zero-Cost AI Stack token quota dashboard showing 530.3M remaining of a 531M monthly budget"
                    className="w-full h-auto block object-cover"
                  />
                ) : (
                  <div className="p-5 sm:p-6">
                    {/* Browser / app frame header */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-5">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="ml-2 text-xs font-mono text-slate-400">
                          ai-stack / quota-router
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400">
                        FREE TIER POOL
                      </span>
                    </div>

                    {/* Highlighted "530.3M remaining" box */}
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/[0.08] p-4 sm:p-5 mb-4">
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                          Monthly Token Budget
                        </span>
                        <span className="text-xs font-mono text-slate-300 tabular-nums">
                          531M limit
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2.5 mb-3">
                        <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                          530.3M
                        </span>
                        <span className="text-sm font-semibold text-emerald-300">
                          remaining
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden mb-2">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-primary"
                          style={{ width: '99.8%' }}
                        />
                      </div>
                      <p className="text-xs text-slate-400 tabular-nums">
                        530.3M tokens remaining of a 531M monthly budget · $0.00/mo API spend
                      </p>
                    </div>

                    {/* Routed provider layers */}
                    <div className="space-y-2.5">
                      {[
                        {
                          lane: 'Speed Lane',
                          models: 'Low-latency coding & autocomplete',
                          route: 'Auto-routed',
                        },
                        {
                          lane: 'Intelligence Lane',
                          models: 'Architecture, reasoning & multi-file edits',
                          route: 'Auto-routed',
                        },
                        {
                          lane: 'Overflow Fallback',
                          models: 'Provider limit protection across keys',
                          route: 'Standby',
                        },
                      ].map((row) => (
                        <div
                          key={row.lane}
                          className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-100">{row.lane}</p>
                            <p className="text-[11px] text-slate-400 truncate">{row.models}</p>
                          </div>
                          <span className="text-[11px] font-mono text-emerald-300 shrink-0">
                            {row.route}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Tools: Cursor · Open Code · Claude workflows</span>
                      <span className="font-mono text-slate-300">0% markup</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM AND WHAT YOU GET */}
      <section className="py-20 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              AI is getting expensive. Your setup doesn&apos;t have to be.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Subscriptions, usage caps and surprise bills push builders to quit before they
              finish. Free-tier and open-source models can carry real projects when they are set up
              and routed properly. This class shows the exact setup.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHAT_YOU_GET.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-emerald-400/35 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="font-mono text-xs text-slate-500">{item.num}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHAT WE COVER LIVE */}
      <section id="what-youll-learn" className="py-20 border-t border-border/60 scroll-mt-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              What You&apos;ll Learn, Live
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {CURRICULUM.map((mod, idx) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
              >
                <div className="shrink-0 flex flex-col items-center">
                  <span className="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 text-primary font-mono text-xs font-bold flex items-center justify-center">
                    {mod.num}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-1.5">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{mod.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold text-emerald-300 shrink-0">
              End-of-class bonus
            </span>
            <p className="text-sm sm:text-base text-slate-200">
              Bonus at the end of class: a short look at the AI mastermind community and what comes
              next.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHO SHOULD JOIN & INSTRUCTOR */}
      <section className="py-20 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-6xl space-y-16">
          {/* Who This Is For */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6">
              Who This Is For
            </h2>
            <div className="border-y border-border py-5 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-base sm:text-lg text-slate-200">
              {AUDIENCE.map((group, idx) => (
                <React.Fragment key={group}>
                  <span className="font-medium">{group}</span>
                  {idx < AUDIENCE.length - 1 && (
                    <span className="text-emerald-400 select-none" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Instructor Block */}
          <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-10 p-7 sm:p-10 rounded-2xl bg-card border border-border">
            <div className="shrink-0">
              <img
                src="/image/Gospel-ononwi.png"
                alt="Gospel Ononwi, Software Engineer, AI Product Builder and Founder of Bluewaves Technology"
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover object-top border border-white/15 shadow-lg"
              />
            </div>
            <div className="text-center md:text-left">
              <p className="font-display text-xl sm:text-2xl font-bold text-foreground mb-3">
                Gospel Ononwi, Software Engineer, AI Product Builder and Founder of Bluewaves
                Technology.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Gospel builds web apps, AI solutions and business software with React, Node.js,
                Firebase and AI coding tools, and is the author of Ship It Right. He runs this stack
                himself every month and teaches it the way he builds: on screen, step by step.
              </p>
              <p className="text-sm font-semibold text-emerald-400">Learn by building.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SESSION DETAILS AND PRICING */}
      <section className="py-20 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-10">
            Reserve Your Seat
          </h2>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Session Details Table */}
            <div className="lg:col-span-6 rounded-2xl bg-card border border-border p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-5">
                  Session Details
                </h3>
                <dl className="divide-y divide-border">
                  {SESSION_DETAILS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-sm font-medium text-slate-400">{row.label}</dt>
                      <dd className="text-sm sm:text-base font-semibold text-foreground text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Pricing & CTA Card */}
            <div className="lg:col-span-6 rounded-2xl bg-card border border-emerald-400/35 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-foreground mb-5">
                  Live seat: $25 / ₦25,000, one-time payment.
                </p>
                <ul className="space-y-3 mb-8">
                  {SEAT_INCLUDES.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-200 text-sm sm:text-base">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href={SELAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 h-13 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-all shadow-[0_10px_30px_-8px_rgba(16,185,129,0.5)]"
                >
                  <span>Reserve My Seat</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <p className="mt-3.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  After the live session, the replay will be sold separately at a higher price. Live
                  seats get it included.
                </p>
                {REGISTRATION_DEADLINE && (
                  <p className="mt-2 text-xs text-slate-400">
                    Registration closes {REGISTRATION_DEADLINE}.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="faq" className="py-20 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-8">
            FAQ
          </h2>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {FAQS.map((item, idx) => (
              <AccordionItem
                key={item.q}
                value={`faq-${idx}`}
                className="rounded-xl bg-card border border-border px-5 sm:px-6 data-[state=open]:border-emerald-400/35 transition-colors"
              >
                <AccordionTrigger className="text-left font-display text-base sm:text-lg font-semibold text-foreground hover:no-underline py-5">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-slate-300 leading-relaxed pb-5">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-20 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-card via-card to-emerald-500/[0.08] p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              The class is live on Saturday, December 12. Your seat is one click away.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Reserve your seat and build your zero-cost AI stack with me.
            </p>
            <a
              href={SELAR_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-13 px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-all shadow-[0_10px_30px_-8px_rgba(16,185,129,0.55)]"
            >
              <span>Reserve My Seat</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}