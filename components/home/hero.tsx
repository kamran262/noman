"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Target,
  Users,
  BarChart3,
  Sparkles,
} from "lucide-react";

import { heroMetrics } from "@/lib/site-data";
import { CtaLink, Eyebrow } from "@/components/site-ui";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080808] px-4 pb-8 pt-28 sm:pt-32 lg:pt-36">
      {/* =========================================
          FULL-WIDTH BACKGROUND IMAGE
      ========================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/noman-hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/55 via-[#080808]/20 to-transparent" />

        {/* Bottom blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/15 via-transparent to-[#080808]/65" />

        {/* Overall contrast */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* AMBIENT LIGHT */}
      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="pointer-events-none absolute -left-40 top-20 -z-10 size-[500px] rounded-full bg-amber-500/15 blur-[140px]"
      />

      {/* =========================================
          MAIN HERO CONTENT
      ========================================= */}

      <div className="relative mx-auto max-w-[1320px]">
        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-20 flex min-h-[570px] w-full flex-col items-start justify-center py-10 lg:min-h-[650px] lg:w-[55%] lg:py-12"
        >
          {/* SPECIALIST BADGE */}

          {/* <div className="mb-7">
            <Eyebrow>
              <span className="flex items-center gap-2">
                <Sparkles className="size-3.5 text-amber-400" />
                Marketing Specialist
              </span>
            </Eyebrow>
          </div> */}

          {/* HEADLINE */}

          <h1 className="max-w-[650px] text-balance text-[40px] font-extrabold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
            Growing Quran Academies to{" "}
            <span className="bg-gradient-to-r from-[#FFF0A6] via-[#FACC15] to-[#E99A08] bg-clip-text text-transparent">
              Unlock Their Full Potential.
            </span>
          </h1>

          {/* DESCRIPTION */}

          <p className="mt-7 max-w-[560px] text-sm leading-7 text-zinc-300 sm:text-base sm:leading-8">
            Helping Quran academies attract more international students through
            strategic Meta Ads, data-driven marketing, and proven growth
            strategies.
          </p>

          {/* SPECIALTIES */}

          {/* CTA BUTTONS */}

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <CtaLink
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#F59E0B] px-7 py-4 text-sm font-bold text-zinc-950 shadow-[0_0_30px_rgba(250,204,21,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(250,204,21,0.5)] sm:text-base"
            >
              Get a Free Strategy Call
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </CtaLink>

            <CtaLink
              href="/project"
              variant="ghost"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-black/40 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/60 hover:bg-amber-400/10 sm:text-base"
            >
              View Case Studies
            </CtaLink>
          </div>

          {/* AVAILABILITY */}
        </motion.div>

        {/* =========================================
            RIGHT SIDE - TRANSPARENT NOMAN PORTRAIT
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto mt-4 h-[440px] w-full max-w-[530px] sm:h-[550px] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[49%] lg:max-w-[650px]"
        >
          {/* GOLDEN GLOW BEHIND PORTRAIT */}

          <div className="pointer-events-none absolute bottom-[15%] left-[20%] size-[300px] rounded-full bg-amber-400/15 blur-[110px]" />

          {/* PORTRAIT IMAGE */}

          <div className="absolute inset-0 z-10">
            <Image
              src="/images/noman-gulistan.png"
              alt="Noman Gulistan - Quran Academy Growth Specialist"
              fill
              priority
              sizes="(min-width: 1024px) 49vw, 100vw"
              className="object-contain object-bottom"
            />
          </div>

          {/* =====================================
              FLOATING MARKETING CARDS
          ===================================== */}

          {/* TOP RIGHT CARD */}

          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-[15%] z-20 hidden items-center gap-3 rounded-2xl border border-amber-400/30 bg-[#11100d]/90 px-3 py-3 shadow-2xl backdrop-blur-xl sm:flex lg:right-0"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
              <BarChart3 className="size-5" />
            </span>

            <div>
              <p className="text-xs font-extrabold text-white">
                Growth Focused
              </p>
              <p className="text-[10px] text-zinc-400">Data-driven Meta Ads</p>
            </div>
          </motion.div>

          {/* LEFT SIDE CARD */}

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-[40%] z-20 hidden items-center gap-3 rounded-2xl border border-amber-400/30 bg-[#11100d]/95 px-3 py-3 shadow-2xl backdrop-blur-xl xl:flex"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
              <Users className="size-4" />
            </span>

            <div>
              <p className="text-xs font-extrabold text-white">
                Global Student Leads
              </p>
              <p className="text-[10px] text-zinc-400">International Markets</p>
            </div>
          </motion.div>

          {/* BOTTOM RIGHT CARD */}

          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[12%] right-0 z-20 hidden items-center gap-3 rounded-2xl border border-amber-400/30 bg-[#11100d]/95 px-3 py-3 shadow-2xl backdrop-blur-xl sm:flex"
          >
            <span className="flex size-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
              <TrendingUp className="size-5" />
            </span>

            <div>
              <p className="text-[10px] text-zinc-400">Quran Academy Scaling</p>
              <p className="text-xs font-bold text-white">
                Consistent Enrollments
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* =========================================
          BOTTOM PERFORMANCE METRICS
      ========================================= */}

      <motion.dl
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-30 mx-auto  grid max-w-[1320px] grid-cols-1 overflow-hidden rounded-2xl border border-amber-400/20 bg-[#11100e]/95 shadow-[0_0_35px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:grid-cols-3"
      >
        {heroMetrics.map((metric, index) => (
          <div
            key={metric.label}
            className={`flex flex-col items-center gap-2 px-6 py-7 text-center transition-colors duration-300 hover:bg-amber-400/[0.05] ${
              index !== 0
                ? "border-t border-amber-400/15 sm:border-l sm:border-t-0"
                : ""
            }`}
          >
            <dd className="bg-gradient-to-b from-[#FFF3B0] via-[#FACC15] to-[#D97706] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
              {metric.value}
            </dd>

            <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-zinc-400">
              {metric.label}
            </dt>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
