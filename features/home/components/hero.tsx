import { ArrowRightIcon, CheckIcon, QuoteIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { MINISTRY, SCHEDULE } from "@/lib/config/ministry"

import { PHOTOS } from "../photos"
import { SCRIPTURE } from "../scripture"

const REASSURANCES = ["Always free", "No account needed", "In person or by Zoom"]

/** First thing anyone sees: Christ, our Healer, one clear invitation, and Galatians 5:1. */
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
            className="mt-6 font-heading text-[2.75rem] leading-[1.04] font-medium tracking-[-0.02em] text-foreground md:text-[4.125rem]"
          >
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
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#405468] md:text-xl">
            {MINISTRY.name} is a prayer ministry that moves in the anointing of the Holy Spirit to bring healing and
            wholeness to those who need the power of prayer to heal them.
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
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.9375rem] font-medium text-[#3a4f66]">
            {REASSURANCES.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-white text-primary ring-1 ring-sand">
                  <CheckIcon className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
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
          </div>
          <figure className="relative -mt-16 ml-4 max-w-[330px] rounded-3xl bg-white p-6 shadow-[0_24px_50px_-28px_rgba(13,47,92,0.55)] sm:ml-auto sm:-mr-4 lg:absolute lg:bottom-10 lg:-left-14 lg:m-0">
            <QuoteIcon className="size-7 text-gold" aria-hidden="true" />
            <blockquote className="mt-2 font-heading text-[1.25rem] leading-snug text-[#142a40] italic">
              “{verse.text}”
            </blockquote>
            <figcaption className="mt-3 text-sm font-semibold tracking-[0.1em] text-gold-strong uppercase">
              {verse.reference}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
