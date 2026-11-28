import {
  ArrowRightIcon,
  CalendarDaysIcon,
  CalendarHeartIcon,
  ClockIcon,
  HandHeartIcon,
  HeartHandshakeIcon,
  LockKeyholeIcon,
  MailCheckIcon,
  MapPinIcon,
  NavigationIcon,
  QuoteIcon,
  SparklesIcon,
  SunriseIcon,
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

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-heading text-[34px] leading-[1.08] font-medium tracking-[-0.015em] text-foreground md:text-[48px]"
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
    { icon: ClockIcon, title: "30 minutes", body: "Gentle and unhurried" },
    { icon: MapPinIcon, title: MINISTRY.location.name, body: "Calgary, or by Zoom" },
    { icon: HeartHandshakeIcon, title: "Always free", body: "No account, no cost" },
  ]
  return (
    <section aria-label="At a glance" className="border-y border-sand bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
        {facts.map(({ icon: Icon, title, body }, i) => (
          <li
            key={title}
            className={`flex items-center gap-3 py-6 pr-2 sm:gap-4 lg:py-8 ${i > 0 ? "lg:border-l lg:border-sand lg:pl-8" : ""} ${
              i % 2 === 1 ? "pl-4 max-lg:border-l max-lg:border-sand" : ""
            } ${i < 2 ? "max-lg:border-b max-lg:border-sand" : ""}`}
          >
            <Icon className="size-7 shrink-0 text-primary" strokeWidth={1.6} aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-heading text-[18px] leading-tight font-medium text-foreground sm:text-[19px]">{title}</p>
              <p className="mt-0.5 text-[14px] text-muted-foreground sm:text-[15px]">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- What people may be carrying ---------- */

const BURDENS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: HandHeartIcon,
    title: "Waiting on healing",
    body: "Living with pain, illness or a diagnosis that weighs on you and the people you love.",
  },
  {
    icon: SunriseIcon,
    title: "Grieving or weary",
    body: "Carrying loss, anxiety or a long, hard season that has left you tired inside.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Hurting in relationships",
    body: "Hoping for peace at home, forgiveness, or restoration with someone close to you.",
  },
  {
    icon: SparklesIcon,
    title: "Longing for God's nearness",
    body: "Wanting to feel His presence again, or simply wanting someone to pray with you.",
  },
]

export function CarryingSection() {
  return (
    <section aria-labelledby="carrying-title" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>You are not alone</Eyebrow>
          </div>
          <SectionTitle id="carrying-title">Is something weighing on your heart?</SectionTitle>
          <p className="mt-5 text-lg leading-relaxed text-[#405468]">
            Whatever you are facing, you don&apos;t have to carry it by yourself. We would be honoured to listen, and to
            pray with you.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          <div className="relative min-h-[340px] overflow-hidden rounded-[28px] shadow-[0_36px_70px_-40px_rgba(13,47,92,0.55)]">
            <Image
              src={PHOTOS.hero.src}
              alt={PHOTOS.hero.alt}
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary-deep/90 via-primary-deep/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <Verse verse={SCRIPTURE.near} align="left" tone="dark" />
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {BURDENS.map(({ icon, title, body }) => (
              <li
                key={title}
                className="rounded-[24px] border border-sand bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-30px_rgba(13,47,92,0.45)]"
              >
                <IconBadge icon={icon} />
                <h3 className="mt-5 font-heading text-[23px] leading-tight font-medium">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#46596d]">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- What to expect ---------- */

const STEPS = [
  {
    icon: CalendarHeartIcon,
    title: "Choose a Thursday",
    body: "Pick an open evening up to a month ahead. Just your name, email, phone and what you'd like prayer for.",
  },
  {
    icon: MailCheckIcon,
    title: "We'll email you",
    body: "The prayer minister reviews each request personally and emails to confirm, with a reminder the day before.",
  },
  {
    icon: MapPinIcon,
    title: "Come and be welcomed",
    body: `Arrive at ${MINISTRY.location.name} a few minutes early. Someone will greet you and show you where to go.`,
  },
  {
    icon: HandHeartIcon,
    title: "Pray together",
    body: "A gentle, unhurried 30 minutes with two or three prayer ministers. Share as much or as little as you like.",
  },
]

export function ExpectSection() {
  return (
    <section id="expect" aria-labelledby="expect-title" className="scroll-mt-20 bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>What to expect</Eyebrow>
            <SectionTitle id="expect-title">Simple, gentle and always free</SectionTitle>
            <p className="mt-5 text-lg leading-relaxed text-[#405468]">
              There is nothing to prepare and nothing to pay. Come as you are, and we will meet you there.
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
              <h3 className="mt-5 font-heading text-[23px] leading-tight font-medium">{title}</h3>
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
      <div className="mx-auto max-w-3xl">
        <Verse verse={SCRIPTURE.brokenHearted} size="lg" tone="dark" />
      </div>
    </section>
  )
}

/* ---------- A safe place ---------- */

const PROMISES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: LockKeyholeIcon,
    title: "Held in confidence",
    body: "What you share stays with the prayer team and is treated with care and discretion.",
  },
  {
    icon: UsersIcon,
    title: "Everyone is welcome",
    body: "Whatever your church, background or age, there is a place for you.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "No pressure",
    body: "We pray with you, never at you. You can pause or stop at any time.",
  },
  {
    icon: VideoIcon,
    title: "Too unwell to travel?",
    body: "Ask to join by Zoom when you book, and we will pray with you from home.",
  },
]

export function SafePlaceSection() {
  return (
    <section aria-labelledby="safe-title" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <RoundedPhoto
          photo={PHOTOS.prayingHands}
          sizes="(min-width: 1024px) 540px, 100vw"
          className="aspect-[4/3] lg:order-2 lg:aspect-[4/5]"
        />
        <div>
          <Eyebrow>A safe place</Eyebrow>
          <SectionTitle id="safe-title">You will be cared for, not judged</SectionTitle>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {PROMISES.map(({ icon, title, body }) => (
              <li key={title}>
                <IconBadge icon={icon} />
                <h3 className="mt-4 font-heading text-[21px] leading-tight font-medium">{title}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-[#46596d]">{body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 rounded-2xl border border-sand bg-white px-5 py-4 text-[15px] leading-relaxed text-[#405468]">
            Prayer is offered alongside, never instead of, medical and professional care. Please keep seeing your
            doctor and care team.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- A few promises from scripture ---------- */

export function ScriptureTrio() {
  const verses = [SCRIPTURE.fearNot, SCRIPTURE.restore, SCRIPTURE.shepherd]
  return (
    <section aria-labelledby="promises-title" className="bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>From God&apos;s word</Eyebrow>
          </div>
          <SectionTitle id="promises-title">Promises to hold on to</SectionTitle>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {verses.map((verse) => (
            <li key={verse.reference} className="flex flex-col rounded-[24px] border border-sand bg-cream p-7">
              <QuoteIcon className="size-8 text-gold" aria-hidden="true" />
              <Verse verse={verse} align="left" className="mt-3 flex flex-1 flex-col justify-between gap-2" />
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
    <section id="visit" aria-labelledby="visit-title" className="scroll-mt-20 bg-cream px-5 py-20 md:px-8 md:py-28">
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
      <p className="absolute right-4 bottom-4 left-4 rounded-2xl bg-white/95 px-4 py-3 text-[15px] font-semibold text-[#142a40]">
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
            <Eyebrow onDark>Booking takes two minutes</Eyebrow>
          </div>
          <h2 id="closing-title" className="font-heading text-[36px] leading-[1.08] font-medium md:text-[52px]">
            There is a place for you <span className="text-gold">this {SCHEDULE.weekdayName}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            No account and no cost. If you have any questions first, we would love to hear from you.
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
