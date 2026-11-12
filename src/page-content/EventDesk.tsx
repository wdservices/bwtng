import React, { useState } from 'react';
import { Head as Helmet } from 'vite-react-ssg';
import {
  Shield, Check, ArrowRight, Lock, FileText,
  Mail, ExternalLink, Copy, CheckCheck,
  ChevronRight, Sparkles, Store, Calendar, WandSparkles, ArrowDown,
  ArrowUpRight, ChevronDown, CheckCircle2
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

// EventDesk Gem Logo Mark
const GemMark: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 3h12l4 6-10 12L2 9z" />
    <path d="M11 3v18" />
    <path d="M2 9h20" />
    <path d="m6 3 5 6" />
    <path d="m18 3-5 6" />
  </svg>
);

// Authentic Google Play Download Button
const GooglePlayButton: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({ className = '', size = 'md' }) => {
  const isSm = size === 'sm';
  return (
    <a
      href="https://play.google.com/store/apps/details?id=com.eventdesk.bwtng"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 bg-card hover:bg-secondary text-foreground border border-border rounded-xl ${
        isSm ? 'px-3.5 py-1.5' : 'px-5 py-2.5 sm:py-3'
      } shadow-lg shadow-black/40 transition-all hover:scale-[1.02] group shrink-0 ${className}`}
    >
      {/* Official Google Play 4-Color Vector Logo */}
      <svg className={`${isSm ? 'w-5 h-5' : 'w-6 h-6'} shrink-0`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.609 1.814L13.793 12 3.61 22.185A2.32 2.32 0 0 1 3 20.575V3.424c0-.637.23-1.22.609-1.61z" fill="#00D2FF" />
        <path d="M17.202 8.591L13.793 12l3.41 3.409 3.86-2.193c1.107-.63 1.107-1.787 0-2.424l-3.861-2.2z" fill="#FFD200" />
        <path d="M3.609 22.185L13.793 12l3.41 3.41-10.45 5.952c-.99.564-2.19.423-3.144-.377z" fill="#FF3A44" />
        <path d="M3.609 1.814l6.753 3.844 6.84 3.933-3.409 3.41-10.184-10.187C4.562 2.013 5.762 1.872 6.752 2.436z" fill="#00E676" />
      </svg>
      <div className="flex flex-col text-left leading-none">
        <span className={`${isSm ? 'text-[8px]' : 'text-[9px]'} uppercase tracking-wider text-muted-foreground font-mono`}>
          GET IT ON
        </span>
        <span className={`${isSm ? 'text-xs' : 'text-sm sm:text-base'} font-bold tracking-tight text-foreground mt-0.5`}>
          Google Play
        </span>
      </div>
    </a>
  );
};

export const EventDesk: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedListing, setCopiedListing] = useState(false);
  const [showConsoleTools, setShowConsoleTools] = useState(false);

  const supportEmail = 'info.eventdesk@bwtng.live';
  const canonicalUrl = 'https://www.bwtng.live/eventdesk';
  const effectiveDate = 'November 10, 2026';

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(supportEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyUrl = (anchor: string) => {
    navigator.clipboard?.writeText(`${canonicalUrl}${anchor}`);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2200);
  };

  const handleCopyListingCopy = () => {
    const text = `Short description (80 chars):
Plan events, manage budgets and discover vendors — all in one place.

Full description:
EventDesk — every event starts here.

EventDesk gives event planners and vendors one shared workspace to plan, budget and deliver beautiful events.

For event planners:
• Build events with category budgets and live spend alerts
• Track estimates vs. actuals down to every line item
• Task checklists with due dates, tied to your budget and vendors
• Compare vendors side by side and save your favourites
• Export professional client PDF reports in seconds

For vendors:
• Create your shop with photos, pricing and a WhatsApp contact
• Get discovered by planners in the vendor directory
• Get contacted directly on WhatsApp — no middleman

Built for trust:
• Sign in with Google — no passwords to remember
• Automatic sign-out after 30 minutes for your security
• No ads. No trackers. Your data is never sold.
• Free to start — vendors get a 30-day trial

A product from Bluewaves Technology and Software Development — www.bwtng.live`;
    navigator.clipboard?.writeText(text);
    setCopiedListing(true);
    setTimeout(() => setCopiedListing(false), 2200);
  };

  return (
    <div className="eventdesk-page min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Helmet>
        <title>EventDesk — Event Planning & Vendor Marketplace | Bluewaves Technology</title>
        <meta
          name="description"
          content="EventDesk gives event planners and vendors one unified workspace to plan, budget, and deliver events. Track category budgets, discover verified vendors on WhatsApp, and export client PDF reports. Zero ads, zero trackers."
        />
        <meta
          name="keywords"
          content="EventDesk, event planning software Nigeria, vendor marketplace, event budget tracker, wedding budget planner, event planner app, Bluewaves Technology"
        />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:title" content="EventDesk — Event Planning & Vendor Marketplace Workspace" />
        <meta
          property="og:description"
          content="Plan events, manage line-item budgets and discover verified vendors. Official legal terms, privacy policy, and Google Play documentation for EventDesk."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.bwtng.live/image/work/eventdesk.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="EventDesk — Event Planning & Vendor Marketplace" />
        <meta
          name="twitter:description"
          content="Unified workspace for planners & vendors. Zero ads, zero trackers, Google sign-in only. Created by Bluewaves Technology."
        />
        <meta name="twitter:image" content="https://www.bwtng.live/image/work/eventdesk.jpg" />

        {/* Schema.org SoftwareApplication */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'EventDesk',
            applicationCategory: 'BusinessApplication',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'NGN',
            },
            author: {
              '@type': 'Organization',
              name: 'Bluewaves Technology and Software Development',
              url: 'https://www.bwtng.live',
            },
            description:
              'EventDesk gives event planners and vendors one shared workspace to plan, budget, and deliver beautiful events with zero ads and zero third-party trackers.',
            downloadUrl: canonicalUrl,
          })}
        </script>
      </Helmet>

      {/* Main Global Header with Brand Navigation */}
      <Header />

      {/* Sub-Header / Dedicated Sticky Anchor Navigation for EventDesk */}
      <div className="sticky top-16 z-40 bg-card/95 text-foreground border-b border-border shadow-md backdrop-blur-xl">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between h-13 py-2 gap-4 overflow-x-auto no-scrollbar text-xs">
            {/* Left Brand Badge */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-lg bg-[#FBF8F1] text-[#0C4F33] flex items-center justify-center font-bold">
                <GemMark size={16} />
              </div>
              <span className="font-bold text-sm tracking-tight text-foreground">
                EventDesk<span className="text-primary">.</span>
              </span>
              <span className="hidden sm:inline-block text-[11px] text-muted-foreground font-mono pl-1 border-l border-border">
                Events, beautifully organised
              </span>
            </div>

            {/* Anchor Links */}
            <nav className="flex items-center gap-1 sm:gap-2 shrink-0 font-medium">
              <a
                href="#about"
                className="px-2.5 py-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </a>
              <a
                href="#features"
                className="px-2.5 py-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#subscriptions"
                className="px-2.5 py-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                Subscriptions
              </a>
              <a
                href="#terms"
                className="px-2.5 py-1.5 rounded-md bg-primary/10 text-primary font-semibold hover:bg-primary/15 transition-colors"
              >
                Terms
              </a>
              <a
                href="#privacy"
                className="px-2.5 py-1.5 rounded-md bg-primary/10 text-primary font-semibold hover:bg-primary/15 transition-colors"
              >
                Privacy
              </a>
              <a
                href="#data-safety"
                className="px-2.5 py-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                Data Safety
              </a>
              <a
                href="#contact"
                className="px-2.5 py-1.5 rounded-md hover:bg-white/10 text-[#FBF8F1]/90 hover:text-white transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Google Play CTA in Sub-Nav */}
            <div className="shrink-0 flex items-center gap-2">
              <GooglePlayButton size="sm" />
            </div>
          </div>
        </div>
      </div>

      <main>
        {/* ============================================================
            1. HERO SECTION
        ============================================================ */}
        <section className="eventdesk-hero relative isolate overflow-hidden border-b border-border pt-12 pb-16 lg:py-24">
          <div aria-hidden="true" className="eventdesk-grid absolute inset-0 -z-10 opacity-70" />
          <div aria-hidden="true" className="absolute right-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full border border-primary/10" />
          <div aria-hidden="true" className="absolute right-[-7rem] top-[-5rem] h-[24rem] w-[24rem] rounded-full border border-primary/10" />

          <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-6">
                  <span className="h-px w-8 bg-primary" />
                  Events, beautifully organised
                </div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25 flex items-center justify-center shrink-0">
                    <GemMark size={30} />
                  </div>
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[0.98]">
                    EventDesk<span className="text-primary">.</span>
                  </h1>
                </div>

                <p className="max-w-xl text-xl sm:text-2xl font-medium text-foreground leading-snug mb-5">
                  The calm, clear workspace behind your best events.
                </p>
                <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed mb-8">
                  Plan with confidence, keep budgets in view, and bring trusted vendors into one seamless workflow — from the first idea to the final detail.
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-10">
                  <GooglePlayButton />
                  <Button asChild variant="outline" className="h-12 border-border bg-background/40 text-foreground hover:bg-secondary">
                    <a href="#features">Explore the workspace <ArrowDown className="h-4 w-4" /></a>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/80 pt-5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-2"><Shield className="h-4 w-4 text-primary" /> Privacy-first by design</span>
                  <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> Planner and vendor tools</span>
                  <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Ready for Android</span>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center py-4 lg:py-0">
                <div className="group relative mx-auto w-full max-w-[260px] sm:max-w-[285px] lg:max-w-[295px] xl:max-w-[310px]">
                  {/* Multi-layered ambient background glow & realistic floor shadow */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 sm:-inset-8 rounded-full bg-gradient-to-tr from-primary/35 via-emerald-500/25 to-teal-400/15 blur-3xl opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-8 inset-x-6 h-12 bg-black/80 blur-xl rounded-full scale-90 group-hover:scale-100 group-hover:translate-y-2 group-hover:opacity-90 transition-all duration-700 pointer-events-none"
                  />

                  {/* Floating Device Container with Smooth Hover Lift & Dynamic Tilt */}
                  <div className="relative transform -rotate-1 group-hover:rotate-0 transition-all duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-[1.02]">
                    {/* Sleek Smartphone Chassis Bezel */}
                    <div className="relative rounded-[2.6rem] p-[7px] sm:p-2 bg-gradient-to-b from-neutral-700/80 via-neutral-900 to-black ring-1 ring-white/20 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_25px_rgba(16,185,129,0.2)] group-hover:shadow-[0_35px_80px_-12px_rgba(0,0,0,0.9),0_0_40px_rgba(16,185,129,0.35)] transition-shadow duration-700">
                      
                      {/* Top Dynamic Island / Camera Notch */}
                      <div
                        aria-hidden="true"
                        className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-black rounded-full z-30 flex items-center justify-end pr-2 pointer-events-none ring-1 ring-white/10"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#1c2c38] ring-1 ring-white/10" />
                      </div>

                      {/* Screen with Gloss Glare and Rounded Display Corners */}
                      <div className="relative overflow-hidden rounded-[2.15rem] bg-black border border-white/10">
                        <img
                          src="/assets/aistudio/AISelect_20261110_164045_EventDesk_f61c37c6.jpg"
                          alt="EventDesk mobile application interface showing event categories and planning tools"
                          className="w-full h-auto object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                          loading="eager"
                          width={1055}
                          height={2075}
                        />

                        {/* Interactive Light Reflection / Diagonal Glare Sweep */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"
                        />
                      </div>
                    </div>

                    {/* Sleek Floating Chip (Top Right) */}
                    <div className="absolute -top-3 -right-3 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/95 backdrop-blur-md border border-border/80 shadow-xl shadow-black/40 text-[11px] font-semibold text-foreground transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span>Android App</span>
                    </div>

                    {/* Sleek Floating Chip (Bottom Left) */}
                    <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-card/95 backdrop-blur-md border border-border/80 shadow-2xl shadow-black/40 text-xs font-semibold text-foreground transition-all duration-500 group-hover:-translate-x-1 group-hover:translate-y-1">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/15 text-primary">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </div>
                      <div className="leading-tight">
                        <div className="text-[11px] text-foreground font-bold">100% Free Planner</div>
                        <div className="text-[10px] text-muted-foreground font-normal">Zero ads · Zero trackers</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Legal Jump Bar */}
        <section className="bg-card border-y border-border py-4">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-foreground">
                <Shield className="w-4 h-4 text-primary shrink-0" />
                <span className="font-bold">Product information:</span>
                <span className="text-muted-foreground">
                  Official terms, privacy details, subscriptions, and safety information.
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <a
                  href="#terms"
                  className="px-3 py-1.5 rounded-md bg-background border border-border text-muted-foreground font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  Terms
                </a>
                <a
                  href="#privacy"
                  className="px-3 py-1.5 rounded-md bg-background border border-border text-muted-foreground font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  Privacy
                </a>
                <a
                  href="#subscriptions"
                  className="px-3 py-1.5 rounded-md bg-background border border-border text-muted-foreground font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  Subscriptions
                </a>
                <a
                  href="#data-safety"
                  className="px-3 py-1.5 rounded-md bg-background border border-border text-muted-foreground font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  Data safety
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. ABOUT SECTION (CLEAN & CLIENT-FOCUSED)
        ============================================================ */}
        <section id="about" className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                01. App Overview &amp; Mission
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D1F16] tracking-tight mt-1 mb-4">
                What EventDesk is and who it serves.
              </h2>
              <p className="text-[#5A675C] text-sm sm:text-base leading-relaxed">
                EventDesk is an event-management workspace engineered by Bluewaves Technology and Software Development.
                It provides a balanced operational hub for two core audiences: <strong>event planners</strong> managing
                multi-category budgets and checklists, and <strong>vendors</strong> showcasing their shops to attract clients
                via zero-friction WhatsApp communication.
              </p>
            </div>

            {/* Core Value Pillars */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 rounded-2xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="w-10 h-10 rounded-xl bg-[#0C4F33]/10 text-[#0C4F33] flex items-center justify-center font-bold text-sm mb-4">
                  <Calendar className="w-5 h-5 text-[#0C4F33]" />
                </div>
                <h3 className="font-bold text-base text-[#0D1F16] mb-2">Budget Clarity for Planners</h3>
                <p className="text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  Break down large events into line items across venue, catering, décor, and entertainment. Stay ahead of overruns with automatic variance alerts.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="w-10 h-10 rounded-xl bg-[#0C4F33]/10 text-[#0C4F33] flex items-center justify-center font-bold text-sm mb-4">
                  <Store className="w-5 h-5 text-[#0C4F33]" />
                </div>
                <h3 className="font-bold text-base text-[#0D1F16] mb-2">Instant Reach for Vendors</h3>
                <p className="text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  Publish packages, pricing, and visual portfolios to a curated directory of active planners. Start with a free 30-day trial and receive direct client WhatsApp chats.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="w-10 h-10 rounded-xl bg-[#0C4F33]/10 text-[#0C4F33] flex items-center justify-center font-bold text-sm mb-4">
                  <Shield className="w-5 h-5 text-[#0C4F33]" />
                </div>
                <h3 className="font-bold text-base text-[#0D1F16] mb-2">Privacy &amp; Trust First</h3>
                <p className="text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  Zero ads and zero tracking analytics. Sign in securely with Google and enjoy 30-minute background auto-logout for complete financial confidentiality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            3. FEATURES SECTION (2 COLUMNS: PLANNERS / VENDORS)
        ============================================================ */}
        <section id="features" className="py-16 sm:py-20 bg-[#F8FBF9] border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                02. Feature Architecture
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D1F16] tracking-tight mt-1 mb-3">
                Built specifically for planners and vendors.
              </h2>
              <p className="text-[#5A675C] text-sm sm:text-base">
                Each role receives specialized workflows, while sharing a secure brand profile and real-time offline capability.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* For Event Planners */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DDE3DF] shadow-sm hover:border-[#0C4F33]/40 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#0C4F33]/10 text-[#0C4F33] flex items-center justify-center mb-6">
                  <Calendar className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono uppercase text-[#0C4F33] font-bold mb-1">
                  Organizer Suite
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0D1F16] mb-3">
                  For Event Planners
                </h3>
                <p className="text-sm text-[#5A675C] mb-6 leading-relaxed">
                  Eliminate spreadsheet chaos with precision budgeting, line-item variance detection, vendor comparisons, and client-ready reporting.
                </p>

                <ul className="space-y-3.5 text-xs sm:text-sm text-[#0D1F16]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Category Budgets:</strong> Structure budgets by venue, catering, décor, photography, audio/visual, and entertainment.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Spend Variance Alerts:</strong> Live monitoring of estimated vs. actual expenses with per-line and per-category alerts.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Task Checklists:</strong> Due-date tracking tightly linked to budget line items and specific assigned vendors.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Side-by-Side Vendor Comparison:</strong> Evaluate vendor proposals side by side, review item pricing, and save favorites.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Polished Client PDF Exports:</strong> Generate professional, branded PDF financial and timeline summaries completely on-device.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Event History &amp; Ratings:</strong> Keep an indexed audit of past executed events with vendor performance notes.
                    </div>
                  </li>
                </ul>
              </div>

              {/* For Vendors */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DDE3DF] shadow-sm hover:border-[#0C4F33]/40 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#E8AA4E]/20 text-[#301D0D] flex items-center justify-center mb-6">
                  <Store className="w-6 h-6 text-[#0C4F33]" />
                </div>
                <div className="text-xs font-mono uppercase text-[#0C4F33] font-bold mb-1">
                  Merchant Hub
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0D1F16] mb-3">
                  For Vendors
                </h3>
                <p className="text-sm text-[#5A675C] mb-6 leading-relaxed">
                  Establish a verified public storefront, publish itemized pricing with photos, and receive high-intent client inquiries straight into WhatsApp.
                </p>

                <ul className="space-y-3.5 text-xs sm:text-sm text-[#0D1F16]">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Verified Public Storefront:</strong> Shop name, bio, verified WhatsApp contact, and cover imagery.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Per-Category Catalog &amp; Pricing:</strong> List rental packages, culinary menus, and photography tiers with photos.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Directory Discovery:</strong> Appear in the curated directory so verified planners discover your services.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Direct WhatsApp Contact:</strong> 1-tap links open WhatsApp immediately. No middleman, zero platform message fees.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>Planner Bookmarks:</strong> Planners can star and save your shop to their preferred vendor roster for repeat bookings.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2C965D]/15 text-[#2C965D] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div>
                      <strong>30-Day Free Trial:</strong> Full directory visibility for 30 days upon shop creation without upfront commitment.
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Shared Architecture Banner */}
            <div className="mt-8 p-6 rounded-2xl bg-[#0C4F33] text-[#FBF8F1] border border-[#2C965D]/30 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="font-bold text-base mb-1">Shared Foundations &amp; Dual-Role Switching</h4>
                <p className="text-xs sm:text-sm text-[#FBF8F1]/80 max-w-2xl leading-relaxed">
                  Both roles share Google sign-in, custom brand profiles (brand name, tagline, contingency %, currency formatting),
                  and can switch between Planner and Vendor views at any time inside Settings.
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-white/10 text-xs font-mono">Currency: Minor Units</span>
                <span className="px-3 py-1.5 rounded-lg bg-[#E8AA4E] text-[#301D0D] text-xs font-bold font-mono">Dual Roles</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. HOW IT WORKS
        ============================================================ */}
        <section id="how-it-works" className="py-16 sm:py-20 bg-white border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                03. User Onboarding
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D1F16] tracking-tight mt-1 mb-3">
                How EventDesk works from day one.
              </h2>
              <p className="text-[#5A675C] text-sm sm:text-base">
                Zero friction, no passwords to memorize, and no dummy sample data cluttering your screen.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="w-10 h-10 rounded-xl bg-[#0C4F33] text-white flex items-center justify-center font-bold text-sm mb-4">
                  1
                </div>
                <h3 className="font-bold text-lg text-[#0D1F16] mb-2">Sign in with Google</h3>
                <p className="text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  Fast, cryptographically secure authentication using your verified Google profile. No complex passwords to lose or reset.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="w-10 h-10 rounded-xl bg-[#0C4F33] text-white flex items-center justify-center font-bold text-sm mb-4">
                  2
                </div>
                <h3 className="font-bold text-lg text-[#0D1F16] mb-2">Select Your Primary Role</h3>
                <p className="text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  Choose <strong>Event Planner</strong> or <strong>Vendor</strong> on first launch. This sets your initial workspace; both sides remain accessible in Settings.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="w-10 h-10 rounded-xl bg-[#0C4F33] text-white flex items-center justify-center font-bold text-sm mb-4">
                  3
                </div>
                <h3 className="font-bold text-lg text-[#0D1F16] mb-2">Build or Publish with Real Data</h3>
                <p className="text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  Start fresh with clean real-world data. Planners organize budgets and export PDF summaries; vendors launch their shop with photos and WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            5. SUBSCRIPTIONS SUMMARY (§4: 30-DAY TRIAL — matches SUBSCRIPTION_DAYS=30 in app)
        ============================================================ */}
        <section id="subscriptions" className="py-16 sm:py-20 bg-[#EEE8D6]/50 border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                04. Vendor Shop Subscriptions
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D1F16] tracking-tight mt-1 mb-3">
                30 days Trial &amp; Active Directory Visibility
              </h2>
              <p className="text-[#5A675C] text-sm sm:text-base leading-relaxed">
                Clear, upfront commercial terms without hidden charges or surprising auto-renewals.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-[#DDE3DF] shadow-sm">
                <h3 className="font-bold text-lg text-[#0D1F16] mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2C965D]" />
                  30 days Trial &amp; Active Directory Visibility
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  <li>
                    &bull; <strong>Creating a shop is 100% free.</strong> Every new vendor shop starts with a <strong>30-day trial</strong>, during which it is publicly listed in the vendor directory.
                  </li>
                  <li>
                    &bull; After the trial, a shop needs an active subscription to remain publicly visible to planners and other users.
                  </li>
                  <li>
                    &bull; <strong>Expired shops are hidden:</strong> An expired shop and its item listings become invisible to all users until renewed. No data is lost.
                  </li>
                  <li>
                    &bull; <strong>Renewal Extension:</strong> Each renewal extends the subscription from the later of the current expiry date or the renewal date.
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-[#DDE3DF] shadow-sm">
                <h3 className="font-bold text-lg text-[#0D1F16] mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8AA4E]" />
                  Billing &amp; Consumer Guarantees
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-[#5A675C] leading-relaxed">
                  <li>
                    &bull; <strong>Google Play Billing:</strong> Paid renewals, when introduced, will be sold and securely processed through Google Play Billing with explicit price confirmation beforehand.
                  </li>
                  <li>
                    &bull; <strong>Pre-Launch Phase:</strong> While the application is in its initial pre-launch/trial phase, renewals may be offered at zero charge.
                  </li>
                  <li>
                    &bull; <strong>Planners Are Free:</strong> Event planner tools (budgets, checklists, comparisons, client PDF exports) are 100% free with <strong>no ads anywhere</strong> in the app.
                  </li>
                  <li>
                    &bull; <strong>Refunds:</strong> Except where required by applicable consumer law, subscription periods already started are non-refundable. Statutory consumer rights remain unaffected.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            6. TERMS & CONDITIONS (§3 FULL DRAFT)
        ============================================================ */}
        <section id="terms" className="py-16 sm:py-24 bg-white border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            {/* Header with Copy Link */}
            <div className="border-b border-[#DDE3DF] pb-6 mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                    Section #terms · Official Legal Agreement
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D1F16] tracking-tight mt-1">
                    EventDesk — Terms and Conditions
                  </h2>
                </div>
                <button
                  onClick={() => handleCopyUrl('#terms')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FBF9] hover:bg-[#EEE8D6] text-[#0C4F33] border border-[#DDE3DF] text-xs font-mono transition-colors self-start"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy #terms Link</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5A675C] mt-3 font-mono">
                <span>Effective date: {effectiveDate}</span>
                <span>·</span>
                <span>Last updated: {effectiveDate}</span>
                <span>·</span>
                <span>Operator: Bluewaves Technology and Software Development</span>
              </div>
            </div>

            {/* Legal Prose */}
            <div className="prose prose-slate max-w-none text-xs sm:text-sm text-[#0D1F16] leading-relaxed space-y-8">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">1. Acceptance of Terms</h3>
                <p>
                  These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of the EventDesk mobile application (the &ldquo;App&rdquo;),
                  operated by Bluewaves Technology and Software Development (&ldquo;Bluewaves&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
                  By creating an account through the App (including by checking the &ldquo;I agree to the Terms &amp; Conditions&rdquo; box
                  during sign-up) or by using the App, you agree to be bound by these Terms and our Privacy Policy.
                </p>
                <p className="mt-2 font-medium text-[#0D1F16]">
                  If you do not agree to these Terms, do not use the App.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">2. Eligibility</h3>
                <p>
                  You must be at least 13 years old, or the minimum age required in your country to consent to the collection and processing
                  of personal data, to use the App. By using the App you represent and warrant that you meet this requirement. If you use
                  the App on behalf of an organisation or business entity, you represent that you are authorized to bind that organisation
                  to these Terms.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">3. Accounts and Sign-In</h3>
                <p>
                  <strong>3.1. Google Sign-In Exclusively:</strong> EventDesk uses Google Sign-In exclusively. Your account is created
                  automatically the first time you sign in with Google, and your name, email address, and profile photo are obtained directly
                  from your Google account.
                </p>
                <p className="mt-2">
                  <strong>3.2. Session Protection:</strong> You are responsible for maintaining the security of your device and your Google
                  account. Because sign-in relies on your device&apos;s Google session, do not leave your device unlocked with your Google account
                  signed in if others may access it.
                </p>
                <p className="mt-2">
                  <strong>3.3. 30-Minute Inactivity Protection:</strong> You may sign out at any time from the side menu. For your protection,
                  the App <strong>automatically signs you out after 30 minutes</strong> of being in the background.
                </p>
                <p className="mt-2">
                  <strong>3.4. Role Assignment:</strong> On first sign-in you will be asked whether you are using EventDesk as an event planner
                  or a vendor. This choice is stored with your account and can be changed later in Settings. The role is a category, not a
                  restriction — both roles can use all features of the App.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">4. Subscriptions (Vendor Shops)</h3>
                <p>
                  <strong>4.1. Free 30-Day Trial:</strong> Creating a vendor shop is free and starts with a 30-day trial. During the trial,
                  your shop is publicly visible in the vendor directory.
                </p>
                <p className="mt-2">
                  <strong>4.2. Expiry &amp; Directory Hiding:</strong> Each vendor shop has a subscription expiry date. When the subscription
                  expires, the shop and its listings become invisible to all users until it is renewed. Renewing extends the subscription by 30 days
                  from the later of the current expiry date or the renewal date.
                </p>
                <p className="mt-2">
                  <strong>4.3. Google Play Billing:</strong> While the App is in its pre-launch/trial phase, renewal may be offered at no charge.
                  Paid subscriptions, when introduced, will be sold and processed through Google Play Billing. The price, in-app purchase details,
                  and any automatic-renewal terms will be displayed at the point of purchase before you confirm.
                </p>
                <p className="mt-2">
                  <strong>4.4. Refunds:</strong> Except where required by law, subscriptions already purchased are non-refundable for the unused
                  portion of the period. Statutory refund rights (such as under applicable consumer protection legislation or Google Play&apos;s refund
                  policy) are unaffected.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">5. Vendor and Planner Conduct</h3>
                <p>
                  <strong>5.1. Vendor Obligations:</strong> Vendors are responsible for the content of their shop, item listings, prices, photos,
                  and WhatsApp number. You must have the legal right to post all content you upload. Listings must be truthful and must not
                  misrepresent services, prices, or availability.
                </p>
                <p className="mt-2">
                  <strong>5.2. Planner Obligations:</strong> Planners are responsible for the event data, budgets, and client information they enter
                  into the App.
                </p>
                <p className="mt-2">
                  <strong>5.3. Prohibited Conduct:</strong> You agree NOT to:
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Post content that is unlawful, misleading, fraudulent, defamatory, or infringing;</li>
                  <li>Upload malware or attempt to interfere with the App&apos;s operation;</li>
                  <li>Use the App to harvest contact information for unsolicited commercial marketing or spam;</li>
                  <li>Impersonate another person, business, or entity;</li>
                  <li>Circumvent security controls or bypass role-based access rules.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">6. Third-Party Services</h3>
                <p>
                  The App relies on third-party services, each governed by its own independent terms: <strong>Google</strong> (sign-in, Firebase backend,
                  Google Play), <strong>WhatsApp</strong> (vendor contact — clicking the WhatsApp button opens the WhatsApp app via a <code className="font-mono text-xs">wa.me</code> link;
                  messages are exchanged directly between you and the vendor and are NOT transmitted through EventDesk servers), and <strong>Cloudinary</strong> (hosting
                  of photos you upload). We are not responsible for the availability, conduct, or policies of these third-party services.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">7. User Content and Licence</h3>
                <p>
                  You retain ownership of everything you create in the App (event plans, budgets, tasks, shop listings, photos, and profile information).
                  You grant us a limited, non-exclusive, royalty-free licence to host, store, process, and display this content solely for the purpose of
                  operating the App (for example: making your shop photo visible to other users, or rendering your PDF report). This licence ends when you
                  delete the content or your account, except for copies already shared with others (e.g., a PDF report you exported and sent to a client)
                  and routine system backups.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">8. Intellectual Property</h3>
                <p>
                  The App, including its name, logo (the Gem mark), design, UI assets, and underlying software code, is the property of Bluewaves
                  Technology and Software Development and is protected by applicable copyright, trademark, and intellectual-property laws. You may not
                  copy, modify, distribute, or reverse-engineer the App except as permitted by applicable law.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">9. Disclaimers</h3>
                <p>
                  <strong>9.1. AS IS Basis:</strong> THE APP IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND,
                  EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>
                <p className="mt-2">
                  <strong>9.2. No Endorsement of Vendors:</strong> We do not endorse, guarantee, or assume legal responsibility for any vendor, listing,
                  service, or interaction that begins through the App. Any commercial agreement made directly between a planner and a vendor is between
                  those independent parties alone.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">10. Limitation of Liability</h3>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, BLUEWAVES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
                  DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR GOODWILL, ARISING FROM OR RELATING TO YOUR USE OF THE APP. OUR TOTAL LIABILITY SHALL NOT EXCEED
                  THE GREATER OF THE AMOUNTS YOU PAID US IN THE 12 MONTHS PRECEDING THE CLAIM (OR ZERO IF UNPAID).
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">11. Termination</h3>
                <p>
                  You may stop using the App and request account deletion at any time by signing out and contacting us. We may suspend or terminate
                  accounts that violate these Terms, or where we are required to do so by law. We may also discontinue the App with reasonable notice
                  where reasonably practicable.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">12. Changes to These Terms</h3>
                <p>
                  We may update these Terms from time to time. We will update the &ldquo;Last updated&rdquo; date on this page and may notify you in the App.
                  Continued use after changes constitutes acceptance of the revised Terms.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">13. Governing Law</h3>
                <p>
                  These Terms are governed by and construed in accordance with the laws of the <strong>Federal Republic of Nigeria</strong>, without
                  regard to conflict-of-law principles. Any legal disputes shall be subject to the jurisdiction of the competent courts of Nigeria.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">14. Contact</h3>
                <p>
                  Questions about these Terms should be directed to:
                </p>
                <div className="p-4 rounded-xl bg-[#F8FBF9] border border-[#DDE3DF] mt-2 font-mono text-xs text-[#0D1F16]">
                  <div><strong>Bluewaves Technology and Software Development</strong></div>
                  <div>Email: <a href={`mailto:${supportEmail}`} className="text-[#0C4F33] underline">{supportEmail}</a></div>
                  <div>Website: <a href="https://www.bwtng.live" className="text-[#0C4F33] underline">https://www.bwtng.live</a></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            7. PRIVACY POLICY (§5 FULL DRAFT)
        ============================================================ */}
        <section id="privacy" className="py-16 sm:py-24 bg-[#F8FBF9] border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            {/* Header with Copy Link */}
            <div className="border-b border-[#DDE3DF] pb-6 mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                    Section #privacy · Google Play Console Reference
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0D1F16] tracking-tight mt-1">
                    EventDesk — Privacy Policy
                  </h2>
                </div>
                <button
                  onClick={() => handleCopyUrl('#privacy')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EEE8D6] text-[#0C4F33] border border-[#DDE3DF] text-xs font-mono transition-colors self-start"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy #privacy Link</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5A675C] mt-3 font-mono">
                <span>Effective date: {effectiveDate}</span>
                <span>·</span>
                <span>Last updated: {effectiveDate}</span>
                <span>·</span>
                <span>Operator: Bluewaves Technology and Software Development</span>
              </div>
            </div>

            {/* Privacy Content */}
            <div className="prose prose-slate max-w-none text-xs sm:text-sm text-[#0D1F16] leading-relaxed space-y-8">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">1. Who We Are</h3>
                <p>
                  EventDesk is operated by <strong>Bluewaves Technology and Software Development</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;).
                  Contact for privacy inquiries or data rights requests:
                  <a href={`mailto:${supportEmail}`} className="text-[#0C4F33] font-semibold underline ml-1">
                    {supportEmail}
                  </a>.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">2. What We Collect and Why</h3>
                <p className="mb-4">
                  We collect only the minimum personal data required to identify your account, enable planner workflows, and publish
                  vendor directories:
                </p>

                <div className="overflow-x-auto rounded-xl border border-[#DDE3DF] bg-white">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-[#0C4F33] text-[#FBF8F1]">
                      <tr>
                        <th className="p-3 border-b border-[#DDE3DF]">Data Type</th>
                        <th className="p-3 border-b border-[#DDE3DF]">Storage Location</th>
                        <th className="p-3 border-b border-[#DDE3DF]">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDE3DF] text-[#0D1F16]">
                      <tr>
                        <td className="p-3 font-medium">Google Account Name, Email, Profile Photo</td>
                        <td className="p-3 text-[#5A675C]">Google / Firebase Auth</td>
                        <td className="p-3">To authenticate and identify your account (Google-only sign-in).</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Internal User ID (UID)</td>
                        <td className="p-3 text-[#5A675C]">Cloud Database</td>
                        <td className="p-3">To securely link your cloud records to your authorized account.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Account Timestamps (Created, Last Sign-In)</td>
                        <td className="p-3 text-[#5A675C]">Cloud Database</td>
                        <td className="p-3">System security and account administration.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Workspace Role (Planner or Vendor)</td>
                        <td className="p-3 text-[#5A675C]">Cloud Database + Local Device Cache</td>
                        <td className="p-3">To present the correct onboarding screens; changeable in Settings.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Brand Profile (Brand Name, Tagline, Phone, Email, Contingency %, Currency)</td>
                        <td className="p-3 text-[#5A675C]">Cloud Database + Local Device</td>
                        <td className="p-3">To render your public profile and brand on exported PDF summaries.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Saved / Starred Vendor IDs</td>
                        <td className="p-3 text-[#5A675C]">Cloud Database</td>
                        <td className="p-3">To display your personal saved vendor roster across devices.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Vendor Shop (Shop Name, WhatsApp, Bio, Cover URL, Item Listings with Prices)</td>
                        <td className="p-3 text-[#5A675C]">Cloud Database</td>
                        <td className="p-3">To publish your shopfront in the public directory (subject to active subscription).</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Photos Uploaded by User (Profile, Shop, Items)</td>
                        <td className="p-3 text-[#5A675C]">Cloud Media Storage (Encrypted HTTPS)</td>
                        <td className="p-3">To render image previews in the mobile application.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Event Plans, Budgets, Checklists, Local Vendor Notes</td>
                        <td className="p-3 text-[#2C965D] font-bold">Your Device Only (Local App Storage)</td>
                        <td className="p-3">Keeps your private financial plans fast, responsive, and available offline.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Session Timestamp</td>
                        <td className="p-3 text-[#5A675C]">Your Device Only</td>
                        <td className="p-3">To automatically sign you out after 30 minutes in the background.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Onboarding Answered/Skipped Flags</td>
                        <td className="p-3 text-[#5A675C]">Your Device Only</td>
                        <td className="p-3">Prevents repeated onboarding popups on each app launch.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#DDE3DF] mt-4">
                  <p className="font-bold text-[#0C4F33] text-xs uppercase font-mono mb-1">
                    Strict Non-Collection Guarantee
                  </p>
                  <p className="text-xs text-[#5A675C]">
                    We do <strong>NOT</strong> collect: precise GPS location, contacts list, call logs, SMS, device advertising ID
                    (AAID), analytics/usage telemetry, or payment card details. <strong>There are zero ads and zero third-party tracking pixels in EventDesk.</strong>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">3. How Your Data Is Shared</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Other Users:</strong> Your vendor storefront (name, bio, WhatsApp number, photos, catalog items, and pricing)
                    is visible to all EventDesk users while your subscription is active. Planners can view this directory to discover your services.
                  </li>
                  <li>
                    <strong>Service Providers (Processors):</strong> Google (Authentication, database hosting) and Cloudinary
                    (photo asset storage). These entities process data exclusively to provide backend infrastructure to us.
                  </li>
                  <li>
                    <strong>WhatsApp Communication:</strong> Tapping &ldquo;WhatsApp&rdquo; opens the WhatsApp application on your device with the vendor&apos;s
                    number. The conversation occurs directly and end-to-end between the two parties; EventDesk does not see, store, or transmit your chat messages.
                  </li>
                  <li>
                    <strong>No Data Brokerage:</strong> We do not sell, rent, or trade your personal information to third parties, advertising networks,
                    or data brokers under any circumstances.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">4. Where Data Is Processed</h3>
                <p>
                  Cloud data is securely stored within enterprise cloud infrastructure. Depending on your jurisdiction,
                  data may be processed in global regions where recognized legal safeguards (including standard contractual clauses) apply.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">5. Data Retention and Deletion</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Account information is retained as long as your account remains active or until you submit a deletion request.</li>
                  <li>Photos remain hosted until deleted with their corresponding listing, storefront, or account.</li>
                  <li>
                    Local device data (budgets, plans, checklists) remains on your physical device until cleared in App Settings (&ldquo;Clear local data&rdquo;)
                    or upon uninstalling the application.
                  </li>
                </ul>
                <div className="p-4 rounded-xl bg-white border border-[#2C965D]/30 mt-3">
                  <div className="font-bold text-[#0C4F33] mb-1">How to Request Immediate Account &amp; Data Deletion:</div>
                  <p className="text-xs text-[#5A675C]">
                    Email <a href={`mailto:${supportEmail}?subject=EventDesk%20Account%20Deletion%20Request`} className="text-[#0C4F33] underline font-semibold">{supportEmail}</a> from
                    the Google email address associated with your EventDesk account with the subject &ldquo;EventDesk Account Deletion Request&rdquo;.
                    Our engineering team will purge your cloud profile, vendor listings, and hosted photos, confirming completion within 5 business days.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">6. Security Architecture</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Strict per-user Attribute-Based Access Control (ABAC) in cloud security rules — users can only modify their own documents.</li>
                  <li>Automatic session logout after 30 minutes in the background.</li>
                  <li>Android auto-backup disabled (<code className="font-mono text-xs">allowBackup=false</code>) to prevent unauthorized extraction.</li>
                  <li>Transport encryption across all connections using HTTPS / TLS 1.3.</li>
                  <li>Passwordless design: No password hash exists on our servers; security depends on Google&apos;s verified OAuth infrastructure.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">7. Children&apos;s Privacy</h3>
                <p>
                  EventDesk is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13.
                  If you discover that a child has provided us with personal data, please contact us at{' '}
                  <a href={`mailto:${supportEmail}`} className="text-[#0C4F33] underline font-semibold">{supportEmail}</a> and we will delete the data immediately.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">8. Your Privacy Rights</h3>
                <p>
                  Depending on your geographic location (including under NDPR, GDPR for the EEA/UK, and CCPA for California), you may have
                  the right to access, rectify, export, or erase your personal information, or object to certain processing. To exercise any of these
                  statutory rights, email <a href={`mailto:${supportEmail}`} className="text-[#0C4F33] underline font-semibold">{supportEmail}</a>.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">9. Third-Party Links</h3>
                <p>
                  The App may open external applications (WhatsApp, phone dialler, email client) via external links. Their independent privacy notices
                  govern their platforms.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">10. Policy Modifications</h3>
                <p>
                  We may periodically revise this Privacy Policy. We will update the &ldquo;Last updated&rdquo; timestamp and notify users through
                  in-app announcements when appropriate.
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4F33] mb-2">11. Privacy Contact</h3>
                <p>
                  Bluewaves Technology and Software Development · Email:{' '}
                  <a href={`mailto:${supportEmail}`} className="text-[#0C4F33] underline font-semibold">{supportEmail}</a> · Website:{' '}
                  <a href="https://www.bwtng.live" className="text-[#0C4F33] underline font-semibold">www.bwtng.live</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            8. DATA SAFETY SUMMARY (§6 PLAY CONSOLE MIRROR)
        ============================================================ */}
        <section id="data-safety" className="py-16 sm:py-20 bg-white border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <div className="border-b border-[#DDE3DF] pb-6 mb-8">
              <span className="text-xs font-mono uppercase tracking-wider text-[#0C4F33] font-bold">
                Section #data-safety · Google Play Console Standard Form
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D1F16] tracking-tight mt-1">
                Google Play Data Safety Declaration
              </h2>
              <p className="text-xs sm:text-sm text-[#5A675C] mt-2">
                This section directly mirrors the declarations submitted in the Google Play Console Data Safety questionnaire.
              </p>
            </div>

            {/* High-Level Badges */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="text-[#2C965D] font-bold text-sm mb-1 flex items-center gap-1.5">
                  <Check className="w-4 h-4 stroke-[3]" /> Zero Data Shared
                </div>
                <div className="text-xs text-[#5A675C]">
                  User data is never sold or shared with external third-party advertisers or data brokers.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="text-[#0C4F33] font-bold text-sm mb-1 flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> Encrypted in Transit
                </div>
                <div className="text-xs text-[#5A675C]">
                  All communication between device and cloud endpoints uses TLS/HTTPS encryption.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FBF9] border border-[#DDE3DF]">
                <div className="text-[#0C4F33] font-bold text-sm mb-1 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> Deletion Requestable
                </div>
                <div className="text-xs text-[#5A675C]">
                  Users can delete local storage anytime or email support for complete cloud account deletion.
                </div>
              </div>
            </div>

            {/* Detailed Table */}
            <div className="overflow-x-auto rounded-xl border border-[#DDE3DF] bg-[#F8FBF9]">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#0C4F33] text-[#FBF8F1]">
                  <tr>
                    <th className="p-3">Data Type</th>
                    <th className="p-3">Collected</th>
                    <th className="p-3">Shared</th>
                    <th className="p-3">Required / Optional</th>
                    <th className="p-3">Purpose</th>
                    <th className="p-3">Deletion Possible</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE3DF] text-[#0D1F16]">
                  <tr>
                    <td className="p-3 font-semibold">User Name</td>
                    <td className="p-3 text-[#2C965D] font-bold">Yes</td>
                    <td className="p-3 font-bold">No</td>
                    <td className="p-3">Required</td>
                    <td className="p-3">Account sign-in &amp; display</td>
                    <td className="p-3 text-[#2C965D]">Yes — via email request</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Email Address</td>
                    <td className="p-3 text-[#2C965D] font-bold">Yes</td>
                    <td className="p-3 font-bold">No</td>
                    <td className="p-3">Required</td>
                    <td className="p-3">Account authentication</td>
                    <td className="p-3 text-[#2C965D]">Yes — via email request</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Photos &amp; Videos</td>
                    <td className="p-3 text-[#2C965D] font-bold">Yes</td>
                    <td className="p-3 font-bold">No</td>
                    <td className="p-3">Optional</td>
                    <td className="p-3">Profile, storefront &amp; item photos</td>
                    <td className="p-3 text-[#2C965D]">Yes — delete listing/account</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">App Activity (Plans, Budgets, Tasks)</td>
                    <td className="p-3 text-[#2C965D] font-bold">Yes (Local)</td>
                    <td className="p-3 font-bold">No</td>
                    <td className="p-3">Optional</td>
                    <td className="p-3">Core app functionality</td>
                    <td className="p-3 text-[#2C965D]">Yes — clear local data</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Device or Other IDs (Internal UID)</td>
                    <td className="p-3 text-[#2C965D] font-bold">Yes</td>
                    <td className="p-3 font-bold">No</td>
                    <td className="p-3">Required</td>
                    <td className="p-3">Account authorization linking</td>
                    <td className="p-3 text-[#2C965D]">Yes — via email request</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-[#5A675C] mt-3 font-mono">
              * Note: No data is collected for advertising, analytics, tracking, or fraud scoring.
            </p>
          </div>
        </section>

        {/* ============================================================
            9. CONTACT SECTION (§7)
        ============================================================ */}
        <section id="contact" className="py-16 sm:py-20 bg-[#F8FBF9] border-t border-[#DDE3DF]">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <div className="rounded-3xl bg-[#0C4F33] text-[#FBF8F1] p-8 sm:p-12 shadow-xl border border-[#2C965D]/30 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#E8AA4E]/10 blur-3xl pointer-events-none"
              />

              <div className="max-w-2xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E8AA4E] text-xs font-mono mb-4">
                  <Mail className="w-3.5 h-3.5" /> Direct Support &amp; Privacy Desk
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#FBF8F1] mb-4">
                  Get in touch with the EventDesk team.
                </h2>

                <p className="text-sm sm:text-base text-[#FBF8F1]/85 leading-relaxed mb-8">
                  For support inquiries, vendor partnerships, or account and data deletion requests,
                  reach out directly to our team.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm font-mono mb-8">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[#E8AA4E] font-bold text-[11px] uppercase mb-1">Support &amp; Data Deletion</div>
                    <a href={`mailto:${supportEmail}`} className="text-white hover:underline block break-all font-semibold">
                      {supportEmail}
                    </a>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[#E8AA4E] font-bold text-[11px] uppercase mb-1">Company Website</div>
                    <a href="https://www.bwtng.live" className="text-white hover:underline block font-semibold">
                      www.bwtng.live
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8AA4E] text-[#301D0D] font-bold text-xs hover:bg-[#f3b55c] transition-colors"
                  >
                    {copiedEmail ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedEmail ? 'Email Copied!' : 'Copy Support Email'}</span>
                  </button>

                  <a
                    href={`mailto:${supportEmail}?subject=EventDesk%20Support`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 font-semibold text-xs transition-colors"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <GooglePlayButton size="sm" />
                </div>

                <p className="text-[11px] text-[#FBF8F1]/60 mt-6">
                  EventDesk is an in-house proprietary product developed and operated by Bluewaves Technology and Software Development.
                </p>
              </div>
            </div>

            {/* Developer / Console Reviewer Tools Drawer (§8 & §9) */}
            <div className="mt-8 rounded-2xl border border-[#DDE3DF] bg-white overflow-hidden">
              <button
                onClick={() => setShowConsoleTools(!showConsoleTools)}
                className="w-full px-6 py-4 flex items-center justify-between text-left text-xs font-semibold text-[#0C4F33] hover:bg-[#F8FBF9] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E8AA4E]" />
                  <span>Google Play Console Checklist &amp; Store Listing Copy (§8 &amp; §9 Reviewer Kit)</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showConsoleTools ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showConsoleTools && (
                <div className="p-6 border-t border-[#DDE3DF] bg-[#F8FBF9] text-xs text-[#0D1F16] space-y-6">
                  {/* Store Listing Copy */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-sm text-[#0C4F33]">Google Play Store Listing Copy</h4>
                      <button
                        onClick={handleCopyListingCopy}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-[#0C4F33] hover:underline"
                      >
                        {copiedListing ? <CheckCheck className="w-3.5 h-3.5 text-[#2C965D]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedListing ? 'Copied listing copy!' : 'Copy Store Text'}</span>
                      </button>
                    </div>

                    <div className="p-3 rounded-lg bg-white border border-[#DDE3DF] font-mono text-[11px] leading-relaxed text-[#5A675C]">
                      <div><strong>Short Description (80 chars max):</strong></div>
                      <div className="text-[#0D1F16] mb-3">Plan events, manage budgets and discover vendors — all in one place.</div>

                      <div><strong>Full Description:</strong></div>
                      <div className="text-[#0D1F16] whitespace-pre-line mt-1">
{`EventDesk — every event starts here.

EventDesk gives event planners and vendors one shared workspace to plan, budget and deliver beautiful events.

For event planners:
• Build events with category budgets and live spend alerts
• Track estimates vs. actuals down to every line item
• Task checklists with due dates, tied to your budget and vendors
• Compare vendors side by side and save your favourites
• Export professional client PDF reports in seconds

For vendors:
• Create your shop with photos, pricing and a WhatsApp contact
• Get discovered by planners in the vendor directory
• Get contacted directly on WhatsApp — no middleman

Built for trust:
• Sign in with Google — no passwords to remember
• Automatic sign-out after 30 minutes for your security
• No ads. No trackers. Your data is never sold.
• Free to start — vendors get a 30-day trial

A product from Bluewaves Technology and Software Development — www.bwtng.live`}
                      </div>
                    </div>
                  </div>

                  {/* Submission Checklist */}
                  <div>
                    <h4 className="font-bold text-sm text-[#0C4F33] mb-2">Google Play Console Verification Checklist</h4>
                    <ul className="space-y-1.5 text-xs text-[#5A675C]">
                      <li>&bull; <strong>Settings &rarr; Policy &rarr; Privacy Policy:</strong> <code className="font-mono text-xs">https://www.bwtng.live/eventdesk#privacy</code></li>
                      <li>&bull; <strong>Data safety section:</strong> Complete according to section #data-safety above (No data shared, no ads, no trackers).</li>
                      <li>&bull; <strong>App content &rarr; Advertising ID:</strong> Declare &ldquo;Does not use advertising ID&rdquo;.</li>
                      <li>&bull; <strong>App content &rarr; News app declaration:</strong> Select &ldquo;No&rdquo;.</li>
                      <li>&bull; <strong>Account Deletion URL:</strong> Points to <code className="font-mono text-xs">https://www.bwtng.live/eventdesk#privacy</code> (email request process to {supportEmail}).</li>
                      <li>&bull; <strong>In-app checkbox wiring:</strong> Checked row links to <code className="font-mono text-xs">https://www.bwtng.live/eventdesk#terms</code>.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default EventDesk;
