import { ArrowRightIcon, QuoteIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { MINISTRY, SCHEDULE } from "@/lib/config/ministry"

import { PHOTOS } from "../photos"
import { SCRIPTURE } from "../scripture"

/** First thing anyone sees: the ministry's name, one clear invitation, Galatians 5:1, and Christ, our Healer over the photo. */
export function Hero() {
  const verse = SCRIPTURE.freedom
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-primary-soft/55">
      {/* Soft light shapes behind the words: decoration only. */}
      <div aria-hidden="true" className="absolute -top-40 -left-40 -z-10 size-[520px] rounded-full bg-white/70" />
      <div aria-hidden="true" className="absolute -right-32 -bottom-48 -z-10 size-[460px] rounded-full bg-primary/[0.07]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary-strong ring-1 ring-sand">
            <span aria-hidden="true" className="size-2 rounded-full bg-gold" />
            Healing prayer · {SCHEDULE.weekdayName} evenings in Calgary
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-heading text-[2.875rem] leading-[1.02] font-medium tracking-[-0.02em] text-primary-deep md:text-[4.5rem]"
          >
            {MINISTRY.name}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#405468] md:text-xl">
            A prayer ministry that moves in the anointing of the Holy Spirit to provide emotional, mental, physical
            and spiritual healing.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href="/book" />}
              size="lg"
              className="px-7 shadow-[0_12px_28px_-12px_rgba(22,79,151,0.7)]"
            >
              Book a prayer session <ArrowRightIcon aria-hidden="true" />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="#expect" />}
              size="lg"
              variant="outline"
              className="bg-white"
            >
              What to expect
            </Button>
          </div>
          <figure className="mt-10 max-w-md rounded-3xl bg-primary-deep p-7 shadow-[0_28px_56px_-24px_rgba(13,47,92,0.75)]">
            <QuoteIcon className="size-8 text-gold" aria-hidden="true" />
            <blockquote className="mt-3 font-heading text-[1.625rem] leading-snug font-semibold text-white md:text-[1.75rem]">
              “{verse.text}”
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold tracking-[0.1em] text-gold uppercase">
              {verse.reference}
            </figcaption>
          </figure>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(13,47,92,0.55)] ring-8 ring-white">
            <Image
              src={PHOTOS.comfort.src}
              alt={PHOTOS.comfort.alt}
              fill
              priority
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 100vw"
              className="object-cover"
            />
            {/* A soft white wash at the top keeps the words clear over the bright sky. */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/85 via-white/50 to-transparent" />
            <p className="absolute top-7 left-7 right-7 font-heading text-[2.5rem] leading-[1.04] font-medium tracking-[-0.02em] text-primary-deep md:top-9 md:left-9 md:text-[3.5rem]">
              Christ, our{" "}
              <span className="relative whitespace-nowrap text-primary">
                Healer
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-gold"
                >
                  <path d="M3 10C60 3 150 2 217 8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
