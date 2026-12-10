import {
  ArrowRightIcon,
  BookOpenIcon,
  BrainIcon,
  CalendarDaysIcon,
  CalendarHeartIcon,
  ClockIcon,
  EarIcon,
  HandHeartIcon,
  HeartCrackIcon,
  LockKeyholeIcon,
  MapPinIcon,
  NavigationIcon,
  QuoteIcon,
  StethoscopeIcon,
  UnlockIcon,
  UsersIcon,
  VideoIcon,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import { LeafIcon } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { MINISTRY, SCHEDULE } from "@/lib/config/ministry"

import { PHOTOS, type Photo } from "../photos"
import { SCRIPTURE } from "../scripture"
import { Verse } from "./verse"

/* ---------- Shared pieces ---------- */

/** Small label above a section title, with a short gold rule as the accent. */
function Eyebrow({ children, onDark }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-sm font-semibold tracking-[0.12em] uppercase ${
        onDark ? "text-white/85" : "text-primary"
      }`}
    >
      <span aria-hidden="true" className="h-0.5 w-7 rounded-full bg-gold" />
      {children}
    </p>
  )
}

function SectionTitle({ id, children, compact }: { id: string; children: ReactNode; compact?: boolean }) {
  return (
    <h2
      id={id}
      className={`font-heading leading-[1.08] font-medium tracking-[-0.015em] text-foreground ${
        compact ? "text-[1.875rem] md:text-[2.375rem]" : "text-[2.125rem] md:text-[3rem]"
      }`}
    >
      {children}
    </h2>
  )
}

/** A rounded photo that fills its box. */
function RoundedPhoto({ photo, className, sizes }: { photo: Photo; className?: string; sizes: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] shadow-[0_36px_70px_-40px_rgba(13,47,92,0.55)] ${className ?? ""}`}
    >
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
    </div>
  )
}

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
      <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  )
}

/* ---------- Key facts, right under the hero ---------- */

export function FactsStrip() {
  const facts: { icon: LucideIcon; title: string; body: string }[] = [
    { icon: CalendarDaysIcon, title: `Every ${SCHEDULE.weekdayName}`, body: SCHEDULE.hoursLabel },
    { icon: ClockIcon, title: "30 minutes", body: "Compassionate and confidential" },
    { icon: MapPinIcon, title: MINISTRY.location.name, body: "Calgary, or by Zoom" },
  ]
  return (
    <section aria-label="At a glance" className="border-y border-sand bg-white">
      <ul className="mx-auto grid max-w-6xl px-5 sm:grid-cols-3 md:px-8">
        {facts.map(({ icon: Icon, title, body }, i) => (
          <li
            key={title}
            className={`flex items-center gap-3 py-5 pr-2 sm:gap-4 sm:py-7 lg:py-8 ${
              i > 0 ? "max-sm:border-t max-sm:border-sand sm:border-l sm:border-sand sm:pl-5 lg:pl-8" : ""
            }`}
          >
            <Icon className="size-7 shrink-0 text-primary" strokeWidth={1.6} aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-heading text-[1.125rem] leading-tight font-medium text-foreground sm:text-[1.1875rem]">{title}</p>
              <p className="mt-0.5 text-[0.875rem] text-muted-foreground sm:text-[0.9375rem]">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Who we pray for ---------- */

const NEEDS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: HeartCrackIcon,
    title: "Emotional pain",
    body: "Anxiety, depression, trauma, rejection, fear, and wounds of the heart.",
  },
  {
    icon: UnlockIcon,
    title: "Spiritual oppression",
    body: "Those seeking freedom from sin and the things that hold them captive.",
  },
  {
    icon: BrainIcon,
    title: "Mental strongholds",
    body: "Those who need to renew their mind in the truth of Jesus Christ.",
  },
  {
    icon: HandHeartIcon,
    title: "Physical illness",
    body: "Sickness, pain and conditions that need God’s healing touch.",
  },
]

export function WhoWePrayForSection() {
  return (
    <section aria-labelledby="pray-for-title" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 flex items-center justify-center gap-4 font-heading text-[1.75rem] leading-tight font-medium text-primary md:text-[2.25rem]">
            <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-gold" />
            You are not alone
            <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-gold" />
          </p>
          <h2
            id="pray-for-title"
            className="flex flex-col gap-4 font-heading text-[1.75rem] leading-[1.2] font-medium tracking-[-0.01em] text-foreground md:text-[2.375rem]"
          >
            <span>Are you struggling to find freedom in your thought life and emotions?</span>
            <span>Do you have negative behaviours that you are not able to stop?</span>
            <span>Is your body in need of physical healing?</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          <RoundedPhoto photo={PHOTOS.hero} sizes="(min-width: 1024px) 460px, 100vw" className="min-h-[340px]" />
          <div>
            <h3 className="mb-5 font-heading text-[1.75rem] leading-tight font-medium">Who we pray for</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {NEEDS.map(({ icon, title, body }) => (
                <li
                  key={title}
                  className="rounded-[24px] border border-sand bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-30px_rgba(13,47,92,0.45)]"
                >
                  <IconBadge icon={icon} />
                  <h4 className="mt-5 font-heading text-[1.4375rem] leading-tight font-medium">{title}</h4>
                  <p className="mt-2 text-base leading-relaxed text-[#46596d]">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- What to expect ---------- */

const STEPS = [
  {
    icon: CalendarHeartIcon,
    title: "Book a Thursday",
    body: "Choose an open evening up to a month ahead. We’ll email you to confirm, with a reminder the day before.",
  },
  {
    icon: UsersIcon,
    title: "Met by a small team",
    body: "Each person is met by a small prayer team of two or three.",
  },
  {
    icon: EarIcon,
    title: "Listening to God",
    body: "The team first quiets themselves and asks the Holy Spirit for revelation, listening for what God wants to say and do.",
  },
  {
    icon: HandHeartIcon,
    title: "Spirit-led prayer",
    body: "They then pray Spirit-led prayers over the person, covering them in the love of God.",
  },
]

export function ExpectSection() {
  return (
    <section id="expect" aria-labelledby="expect-title" className="scroll-mt-20 bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>What to expect</Eyebrow>
            <SectionTitle id="expect-title">Prayer led by the Holy Spirit</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-[#405468]">
              Sessions last about 30 minutes. Everything shared in the room is kept strictly confidential.
            </p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href="/book" />}
            size="lg"
            className="shrink-0 self-start md:self-auto"
          >
            Book a prayer session <ArrowRightIcon aria-hidden="true" />
          </Button>
        </div>

        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* The line joining the steps on wide screens. */}
          <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-sand lg:block" />
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className="relative rounded-[24px] border border-sand bg-cream p-6 lg:border-0 lg:bg-transparent lg:p-0 lg:text-center"
            >
              <span className="relative flex size-14 items-center justify-center rounded-full bg-white text-primary ring-1 ring-sand lg:mx-auto">
                <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 font-heading text-[1.4375rem] leading-tight font-medium">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#46596d]">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- One verse over a photo ---------- */

export function ScriptureBand() {
  return (
    <section aria-label="Scripture" className="relative isolate overflow-hidden px-5 py-24 md:py-32">
      <Image
        src={PHOTOS.morningReading.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_60%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary-deep/75" />
      <div className="mx-auto max-w-3xl text-center">
        <Verse verse={SCRIPTURE.sameForever} size="lg" tone="dark" />
        <p className="mt-8 font-heading text-[1.75rem] leading-tight font-medium text-white md:text-[2.5rem]">
          And He still heals today!
        </p>
      </div>
    </section>
  )
}

/* ---------- Our role ---------- */

const ROLE: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: LockKeyholeIcon,
    title: "Strictly confidential",
    body: "Everything shared in the room is kept strictly confidential.",
  },
  {
    icon: BookOpenIcon,
    title: "Scripture and encouragement",
    body: "As the Spirit leads, the team may share scripture, wisdom, and encouragement during the session.",
  },
  {
    icon: StethoscopeIcon,
    title: "Alongside your care",
    body: "We are not counsellors, and prayer is not a substitute for medical or professional care.",
  },
  {
    icon: VideoIcon,
    title: "Too unwell to travel?",
    body: "Ask to join by Zoom when you book, and we will pray with you from home.",
  },
]

export function OurRoleSection() {
  return (
    <section aria-labelledby="role-title" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <RoundedPhoto
          photo={PHOTOS.prayingHands}
          sizes="(min-width: 1024px) 540px, 100vw"
          className="aspect-[4/3] lg:order-2 lg:aspect-[4/5]"
        />
        <div>
          <Eyebrow>Our role</Eyebrow>
          <SectionTitle id="role-title">What we are, and what we are not</SectionTitle>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {ROLE.map(({ icon, title, body }) => (
              <li key={title}>
                <IconBadge icon={icon} />
                <h3 className="mt-4 font-heading text-[1.3125rem] leading-tight font-medium">{title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#46596d]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- The biblical truths the ministry stands on ---------- */

/** Each card gets its own soft colour, with a stronger stripe along the top. */
const FOUNDATION_CARD = [
  "border-primary bg-primary-soft",
  "border-gold bg-gold-soft",
  "border-primary-strong bg-[#dce9f8]",
]

export function ScriptureTrio() {
  const verses = [SCRIPTURE.stripes, SCRIPTURE.brokenhearted, SCRIPTURE.forgives]
  return (
    <section aria-labelledby="truths-title" className="bg-white px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Our foundation</Eyebrow>
          </div>
          <SectionTitle id="truths-title" compact>
            Our ministry is based on these biblical truths
          </SectionTitle>
        </div>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {verses.map((verse, i) => (
            <li
              key={verse.reference}
              className={`flex flex-col rounded-[20px] border-t-4 p-6 ${FOUNDATION_CARD[i % FOUNDATION_CARD.length]}`}
            >
              <QuoteIcon className="size-7 text-gold" aria-hidden="true" />
              <Verse verse={verse} size="sm" align="left" className="mt-2 flex flex-1 flex-col justify-between gap-1" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Testimonies ---------- */

const TESTIMONIES = [
  { name: "Tamara", text: "After being prayed for, I could feel the love of God for the very first time." },
  { name: "Anonymous", text: "I was powerfully healed from anxiety and depression." },
  { name: "Anthony", text: "Received my salvation!" },
]

export function TestimoniesSection() {
  return (
    <section aria-labelledby="testimonies-title" className="bg-cream px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Testimonies</Eyebrow>
          </div>
          <SectionTitle id="testimonies-title" compact>
            What God has done
          </SectionTitle>
        </div>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {TESTIMONIES.map(({ name, text }) => (
            <li key={name}>
              <figure className="flex h-full flex-col rounded-[20px] bg-primary-deep p-6 shadow-[0_24px_48px_-28px_rgba(13,47,92,0.7)]">
                <QuoteIcon className="size-7 text-gold" aria-hidden="true" />
                <blockquote className="mt-2 flex-1 font-heading text-[1.1875rem] leading-snug text-white italic md:text-[1.25rem]">
                  “{text}”
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-2.5 text-sm font-semibold tracking-[0.1em] text-gold uppercase">
                  <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-gold" />
                  {name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Where and when ---------- */

export function VisitSection() {
  const { location } = MINISTRY
  return (
    <section id="visit" aria-labelledby="visit-title" className="scroll-mt-20 bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <Eyebrow>Where we meet</Eyebrow>
          <SectionTitle id="visit-title">
            {SCHEDULE.weekdayName} evenings at {location.name}
          </SectionTitle>
          <dl className="mt-9 flex flex-col gap-4">
            <div className="flex gap-4 rounded-2xl border border-sand bg-white p-5">
              <MapPinIcon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <dt className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">Address</dt>
                <dd className="mt-1 text-lg">
                  {location.street}, {location.city}
                </dd>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-sand bg-white p-5">
              <ClockIcon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <dt className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">Times</dt>
                <dd className="mt-1 text-lg">
                  {SCHEDULE.weekdayName}s, {SCHEDULE.hoursLabel}. Sessions begin at 7:00, 7:30, 8:00 and 8:30.
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button nativeButton={false} render={<Link href="/book" />} size="lg">
              Book a prayer session
            </Button>
            <Button
              nativeButton={false}
              render={<a href={location.mapsUrl} target="_blank" rel="noopener noreferrer" />}
              size="lg"
              variant="outline"
              className="bg-white"
            >
              <NavigationIcon aria-hidden="true" /> Get directions
            </Button>
          </div>
        </div>
        <MapCard />
      </div>
    </section>
  )
}

function MapCard() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-[32px] bg-sky shadow-[0_36px_70px_-40px_rgba(13,47,92,0.55)] ring-8 ring-white"
    >
      <svg viewBox="0 0 520 380" className="block w-full" fill="none">
        <rect width="520" height="380" fill="#e6eff9" />
        <path d="M-20 260C80 220 160 300 260 262s180-70 290-20" stroke="#c9dcf2" strokeWidth="26" />
        <path d="M120 -10 170 400" stroke="#fff" strokeWidth="14" />
        <path d="M-10 120h540" stroke="#fff" strokeWidth="10" />
        <path d="M380 -10 350 400" stroke="#fff" strokeWidth="10" />
        <rect x="200" y="150" width="120" height="70" rx="12" fill="#cfdff1" />
        <rect x="410" y="170" width="80" height="54" rx="10" fill="#d9e6f5" />
        <rect x="30" y="160" width="70" height="60" rx="10" fill="#d9e6f5" />
        <circle cx="260" cy="150" r="54" fill="#1f68c2" opacity="0.1" />
      </svg>
      <span className="absolute top-[34%] left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 -rotate-45 items-center justify-center rounded-[50%_50%_50%_0] bg-primary shadow-[0_10px_24px_rgba(22,79,151,0.45)]">
        <span className="size-4 rounded-full bg-white" />
      </span>
      <p className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-3 text-[0.9375rem] font-semibold text-[#142a40]">
        {MINISTRY.location.name} · Calgary
      </p>
    </div>
  )
}

/* ---------- Closing invitation ---------- */

export function ClosingInvitation() {
  return (
    <section aria-labelledby="closing-title" className="bg-white px-5 py-20 md:px-8 md:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-primary-deep px-6 py-16 text-center text-white md:px-16 md:py-20">
        <LeafIcon className="pointer-events-none absolute -top-10 -right-10 size-64 text-white/[0.06]" />
        <LeafIcon className="pointer-events-none absolute -bottom-16 -left-12 size-56 -scale-x-100 text-white/[0.05]" />
        <div className="relative mx-auto max-w-2xl">
          <div className="flex justify-center">
            <Eyebrow onDark>Don&apos;t wait</Eyebrow>
          </div>
          <h2 id="closing-title" className="font-heading text-[2.25rem] leading-[1.08] font-medium md:text-[3.25rem]">
            Experience God&apos;s love. Feel the power of prayer.{" "}
            <span className="text-gold">Be set free.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Come and experience the love of God and the freedom you have been longing for.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<Link href="/book" />}
              size="lg"
              className="bg-white px-8 text-primary-strong hover:bg-primary-soft"
            >
              Book a prayer session <ArrowRightIcon aria-hidden="true" />
            </Button>
            <Button
              nativeButton={false}
              render={<a href={`mailto:${MINISTRY.contactEmail}`} />}
              size="lg"
              variant="outline"
              className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Email us a question
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
