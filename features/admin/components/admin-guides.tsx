import { cn } from "cn"
import {
  BookOpenTextIcon,
  CalendarDaysIcon,
  CalendarXIcon,
  ChartColumnIcon,
  CheckCheckIcon,
  CompassIcon,
  HistoryIcon,
  HouseIcon,
  InboxIcon,
  LightbulbIcon,
  MailIcon,
  NotebookPenIcon,
  ShieldCheckIcon,
  UserRoundIcon,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"
import type { ReactNode } from "react"

import { PageHeader } from "@/components/common/page-header"

interface Guide {
  id: string
  title: string
  icon: LucideIcon
  intro: ReactNode
  body: ReactNode
}

/** A small coloured dot or bar, matching what she sees on the screen. */
function Swatch({ className, shape = "dot" }: { className: string; shape?: "dot" | "bar" }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block shrink-0 rounded-full", shape === "dot" ? "size-3.5" : "h-2 w-8", className)}
    />
  )
}

/** Real screenshots live in /public/images/guides, saved at twice their display size. */
const SHOTS = {
  menu: [528, 680],
  "phone-menu": [780, 130],
  "overview-tiles": [1928, 374],
  "this-thursday": [744, 646],
  "request-card": [1128, 560],
  "decline-dialog": [896, 730],
  attendance: [1160, 1256],
  calendar: [1120, 1528],
  "not-available-button": [700, 128],
  "cancel-dialog": [896, 634],
  history: [2032, 1240],
  "new-note": [896, 1022],
  analytics: [2032, 1120],
  "account-menu": [528, 600],
} as const

/** A screenshot of the real screen, with a short caption underneath. */
function Shot({ name, alt, caption }: { name: keyof typeof SHOTS; alt: string; caption: ReactNode }) {
  const [w, h] = SHOTS[name]
  return (
    <figure className="my-1 flex flex-col gap-2.5" style={{ maxWidth: w / 2 }}>
      <a href={`/images/guides/${name}.webp`} target="_blank" rel="noopener" className="block rounded-2xl">
        <Image
          src={`/images/guides/${name}.webp`}
          alt={alt}
          width={w / 2}
          height={h / 2}
          // Already small, sharp WebP files at 2x; re-encoding would blur the text.
          unoptimized
          className="h-auto w-full rounded-2xl border border-border bg-white shadow-[0_18px_40px_-28px_rgba(13,47,92,0.45)]"
        />
      </a>
      <figcaption className="text-[0.9375rem] text-muted-foreground">
        {caption} <span className="md:hidden">Tap the picture to see it bigger.</span>
      </figcaption>
    </figure>
  )
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="flex list-decimal flex-col gap-2.5 pl-6 marker:font-semibold marker:text-primary">{children}</ol>
}

function Points({ children }: { children: ReactNode }) {
  return <ul className="flex list-disc flex-col gap-2.5 pl-6 marker:text-primary">{children}</ul>
}

function Legend({ items }: { items: [ReactNode, string, string, ("dot" | "bar")?][] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map(([label, swatch, meaning, shape]) => (
        <li key={meaning} className="flex items-start gap-3">
          <span className="mt-1.5 flex w-8 justify-center">
            <Swatch className={swatch} shape={shape} />
          </span>
          <span>
            <strong className="font-semibold">{label}</strong> means {meaning}
          </span>
        </li>
      ))}
    </ul>
  )
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-3 rounded-2xl bg-gold-soft px-4 py-3.5 text-[1rem] text-[#5c4210]">
      <LightbulbIcon className="mt-0.5 size-5 shrink-0 text-gold-strong" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="mt-2 text-[1.125rem] font-semibold text-foreground">{children}</h3>
}

const GUIDES: Guide[] = [
  {
    id: "getting-around",
    title: "Finding your way around",
    icon: CompassIcon,
    intro: "Everything you need is in the menu. You can't break anything by looking around.",
    body: (
      <>
        <Points>
          <li>
            <strong>On a computer</strong>, the menu is the dark blue strip down the left side of the screen.
          </li>
          <li>
            <strong>On a phone</strong>, the menu is the row of buttons along the bottom of the screen.
          </li>
          <li>
            Click or tap any word in the menu (Overview, Calendar, History, Notes, Analytics or Guides) to go to that
            page.
          </li>
          <li>
            A small <strong>orange number</strong> next to Overview tells you how many things are waiting for you. When
            it disappears, you&apos;re all caught up.
          </li>
        </Points>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <Shot name="menu" alt="The menu on a computer" caption="The menu on a computer, down the left side." />
          <Shot name="phone-menu" alt="The menu on a phone" caption="The menu on a phone, along the bottom." />
        </div>
        <Tip>
          After you approve, decline or mark something, a small message appears at the bottom of the screen. If you
          made a mistake, tap <strong>Undo</strong> on that message straight away.
        </Tip>
      </>
    ),
  },
  {
    id: "overview",
    title: "The Overview page",
    icon: HouseIcon,
    intro: "This is your home page. It shows what needs you today, so you can start here every time.",
    body: (
      <>
        <p>At the top, four boxes give you a quick summary:</p>
        <Shot name="overview-tiles" alt="The four summary boxes at the top of the Overview page" caption="The four boxes at the top of the Overview page." />
        <Points>
          <li>
            <strong>The first box</strong> shows the coming Thursday only, and how many of its four times are booked.
            The four little bars underneath are the four times, from 7:00 pm to 8:30 pm.
          </li>
          <li>
            <strong>Waiting for you</strong> is how many people have asked for a session and are waiting for your answer.
          </li>
          <li>
            <strong>Sessions in</strong>, followed by the month&apos;s name, is how many times have been booked this
            month, out of all the times available.
          </li>
          <li>
            <strong>Attendance</strong> shows, out of the people who booked in the last three months, how many came.
          </li>
        </Points>
        <p>The colours of the four little bars mean:</p>
        <Legend
          items={[
            ["Blue", "bg-primary", "the time is booked and confirmed.", "bar"],
            ["Orange", "bg-warning", "someone has asked for that time and is waiting for your answer.", "bar"],
            ["Grey", "bg-[#dbe5f0]", "nobody has booked that time yet.", "bar"],
          ]}
        />
        <p>
          Below the boxes, <strong>Needs your attention</strong> lists the requests you need to answer, and any
          sessions where you still need to say who came. On the right, <strong>This Thursday</strong> lists the coming
          Thursday&apos;s times and who is coming.
        </p>
        <Shot name="this-thursday" alt="The This Thursday box listing each time and who is booked" caption="This Thursday: each time, who is coming, and whether it's confirmed." />
      </>
    ),
  },
  {
    id: "requests",
    title: "Answering a prayer request",
    icon: InboxIcon,
    intro:
      "When someone books a time, it isn't confirmed until you say yes. You'll see their request on the Overview page.",
    body: (
      <>
        <p>
          Each request shows the person&apos;s name, the date and time they chose, their phone number, their email and
          what they would like prayer for. A small label such as <strong>In 2 days</strong> tells you how soon it is.
          If it&apos;s within two days, the label is coloured so you notice it.
        </p>
        <Shot name="request-card" alt="A prayer request with Approve, Decline and Their history buttons" caption="A request waiting for your answer." />
        <Sub>To say yes</Sub>
        <Steps>
          <li>
            Click <strong>Approve</strong>.
          </li>
          <li>
            If they asked to join by Zoom, a box will ask for the Zoom link. Copy the link from Zoom, paste it into the
            box and click to confirm.
          </li>
          <li>The person is sent an email straight away to let them know their session is confirmed.</li>
        </Steps>
        <Sub>To say no</Sub>
        <Steps>
          <li>
            Click <strong>Decline</strong>.
          </li>
          <li>
            If you like, write a short, kind message, such as &ldquo;I&apos;m away that week, please book the following
            Thursday.&rdquo; This is optional.
          </li>
          <li>Confirm. The person gets a gentle email with a link to choose another Thursday.</li>
        </Steps>
        <Shot name="decline-dialog" alt="The box that opens when you click Decline, with space for a personal message" caption="When you click Decline, this box lets you add a short message." />
        <p>
          <strong>Their history</strong> shows any times the person has come before and what they asked prayer for.
        </p>
        <Tip>
          Clicked the wrong button? Tap <strong>Undo</strong> on the message at the bottom of the screen within about
          ten seconds, and no email is sent. Once the email has gone, Undo isn&apos;t possible: please contact the
          person yourself.
        </Tip>
      </>
    ),
  },
  {
    id: "attendance",
    title: "After a Thursday: who came",
    icon: CheckCheckIcon,
    intro:
      "Once a Thursday's sessions are over, the Overview page asks you to mark who came. This keeps your records and numbers correct.",
    body: (
      <>
        <Steps>
          <li>
            Go to the Overview page and find the <strong>Mark attendance</strong> box.
          </li>
          <li>
            Next to each name, click <strong>Came</strong> or <strong>Didn&apos;t come</strong>.
          </li>
          <li>
            If everyone came, click <strong>Everyone came</strong> to mark them all at once.
          </li>
        </Steps>
        <Shot name="attendance" alt="The Mark attendance box with Came and Didn't come buttons next to each name" caption="Mark attendance. Here, Ruth didn't come, so an Email Ruth button has appeared." />
        <p>
          When you mark someone as <strong>Didn&apos;t come</strong>, a button appears to <strong>email them</strong>.
          It opens a short, caring message you can change before sending, to check they are alright. Their replies go
          to the ministry&apos;s email address.
        </p>
        <Tip>You can change your answer later. Just click the other button.</Tip>
      </>
    ),
  },
  {
    id: "calendar",
    title: "The Calendar",
    icon: CalendarDaysIcon,
    intro: "The Calendar shows every Thursday in the month and who is booked on each one.",
    body: (
      <>
        <Points>
          <li>Use the arrows next to the month&apos;s name to go to the next or previous month.</li>
          <li>
            Click any Thursday to see its four times. You can approve or decline requests from there too.
          </li>
        </Points>
        <Shot name="calendar" alt="The Calendar page showing a month with coloured dots on each Thursday" caption="The Calendar. The key at the top explains the colours." />
        <p>Each Thursday has small coloured dots, one for each time:</p>
        <Legend
          items={[
            ["A blue dot", "bg-primary", "booked and confirmed."],
            ["A filled orange dot", "bg-warning", "waiting for your answer."],
            ["An empty grey circle", "border-2 border-[#9db0a8] bg-card", "the time is still free."],
            ["A green dot", "bg-success", "the person came."],
            ["An empty orange circle", "border-2 border-warning bg-card", "the session is over but you haven't marked it yet."],
            ["A red dot", "bg-[#b4433a]", "the person didn't come."],
          ]}
        />
      </>
    ),
  },
  {
    id: "cancel-thursday",
    title: "When you can't make a Thursday",
    icon: CalendarXIcon,
    intro: "If you are away or unwell, you can close a Thursday so nobody can book it.",
    body: (
      <>
        <Steps>
          <li>Go to the Calendar and click the Thursday.</li>
          <li>
            Click <strong>I&apos;m not available this Thursday</strong>.
          </li>
          <li>
            If you like, write a reason (for example &ldquo;travelling&rdquo;). Only you will see it.
          </li>
          <li>Confirm.</li>
        </Steps>
        <div className="flex flex-col gap-5">
          <Shot name="not-available-button" alt="The I'm not available this Thursday button" caption="The button is under the Thursday's times." />
          <Shot name="cancel-dialog" alt="The box asking you to confirm cancelling a Thursday" caption="The site checks with you before cancelling, and tells you how many people will be emailed." />
        </div>
        <p>
          If anyone had already booked that day, each of them is emailed straight away to say it is cancelled, with a
          link to choose another Thursday.
        </p>
        <p>
          Changed your mind? Click the same Thursday and choose <strong>Make available again</strong>. People can book
          it again, but anyone whose booking was cancelled will need to book again themselves.
        </p>
        <Tip>
          Please be careful when cancelling a Thursday that already has people booked. Their emails are sent straight
          away and can&apos;t be taken back.
        </Tip>
        <Sub>Cancelling just one session</Sub>
        <p>
          If you can&apos;t meet one person but the rest of the evening goes ahead, click the Thursday in the Calendar
          and choose <strong>Cancel this session</strong> under their name. You can add a personal message. They are
          emailed straight away with a link to choose another time, and their time opens for others to book. If you
          approved them only a few seconds earlier, the confirmation is held back and they get just the cancellation.
        </p>
      </>
    ),
  },
  {
    id: "history",
    title: "History",
    icon: HistoryIcon,
    intro: "History lists every session that has already happened.",
    body: (
      <>
        <Shot name="history" alt="The Session history page with a search box, time buttons and a list of past sessions" caption="Session history. Click a name to see all their visits." />
        <Points>
          <li>Type a name in the search box to find someone quickly.</li>
          <li>
            Use the buttons such as <strong>Last 30 days</strong> or <strong>All time</strong> to choose how far back to
            look.
          </li>
          <li>
            Click a person&apos;s name to see all their visits and everything they have asked prayer for over time,
            along with any notes you have written about them.
          </li>
          <li>
            <strong>Download spreadsheet</strong> saves the list to your computer, so you can open it in Excel or a
            similar program, or print it.
          </li>
        </Points>
        <Sub>If someone asks you to delete their information</Sub>
        <p>
          Open their name, then at the bottom choose <strong>Delete this person&apos;s data</strong> and type their
          name to confirm. Their details, bookings, prayer points, your notes about them and their emails are erased
          for good. This can&apos;t be undone.
        </p>
      </>
    ),
  },
  {
    id: "notes",
    title: "Notes",
    icon: NotebookPenIcon,
    intro: "Notes are your private notebook. Visitors never see them.",
    body: (
      <>
        <Steps>
          <li>
            Click <strong>New note</strong>.
          </li>
          <li>Write whatever you want to remember, for example a follow-up for someone or a practical reminder.</li>
          <li>
            If the note is about a particular person, choose their name from the list. The note will then also appear
            on that person&apos;s history.
          </li>
          <li>Save it.</li>
        </Steps>
        <Shot name="new-note" alt="The New note box with a space to write and a list to choose a person" caption="Writing a new note." />
        <p>Use the search box to find an old note. You can change or delete a note at any time.</p>
        <Tip>Deleting a note removes it for good, so the site asks you to confirm first.</Tip>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: ChartColumnIcon,
    intro: "Analytics gives you the bigger picture of how the ministry is going. It's just for interest.",
    body: (
      <>
        <Shot name="analytics" alt="The Analytics page with summary boxes and a bar chart of sessions each month" caption="Analytics, looking back over 6 months." />
        <Points>
          <li>
            At the top, choose <strong>3, 6 or 12 months</strong> to decide how far back to look.
          </li>
          <li>
            <strong>Sessions held</strong> is how many people you prayed with in that time.
          </li>
          <li>
            <strong>People prayed for</strong> counts each person once, however many times they came.
          </li>
          <li>
            <strong>Attendance</strong> shows how many people came, out of those who booked.
          </li>
          <li>
            The tall bars show each month. The taller the bar, the more sessions were held.
          </li>
          <li>
            <strong>People who come often</strong> lists those who have come more than once. Click a name to see their
            history.
          </li>
        </Points>
      </>
    ),
  },
  {
    id: "emails",
    title: "Emails the site sends for you",
    icon: MailIcon,
    intro: "You don't need to write these. The site sends them by itself at the right time.",
    body: (
      <>
        <Points>
          <li>When someone books: an email saying their request has been received.</li>
          <li>When you approve: a confirmation, with the Zoom link if they are joining online.</li>
          <li>When you decline: a kind note with a link to choose another Thursday.</li>
          <li>The day before their session: a friendly reminder.</li>
          <li>If you cancel a Thursday, or just their session: a message letting them know.</li>
        </Points>
        <p>
          Every email includes a private link the visitor can use to cancel their own booking, up to two days before.
          If they reply to any email, the reply comes to the ministry&apos;s email address.
        </p>
        <Sub>Emails you will receive</Sub>
        <Points>
          <li>When someone new asks for a time, with a link straight to the Overview page.</li>
          <li>A reminder if some requests are still waiting for your answer.</li>
          <li>When a visitor lets you know they can&apos;t make it, with any message they left.</li>
        </Points>
      </>
    ),
  },
  {
    id: "account",
    title: "Signing in and out",
    icon: UserRoundIcon,
    intro: "Only you can sign in to this part of the site.",
    body: (
      <>
        <Points>
          <li>
            To sign out, click your name (at the bottom left on a computer, or the round picture at the top right on a
            phone), then click <strong>Log out</strong>.
          </li>
          <li>
            Forgotten your password? On the sign-in page, click <strong>Forgot password?</strong>. You&apos;ll get an
            email with a link to choose a new one.
          </li>
          <li>
            On a phone, the Overview page may offer to <strong>add the site to your home screen</strong>. This puts an
            icon on your phone so you can open it like an app.
          </li>
        </Points>
        <Shot name="account-menu" alt="The menu that opens when you click your name, with Log out" caption="Click your name to find Log out." />
      </>
    ),
  },
  {
    id: "privacy",
    title: "Keeping people's details safe",
    icon: ShieldCheckIcon,
    intro: "People share personal things in their prayer requests. A few simple habits keep them safe.",
    body: (
      <Points>
        <li>Log out when you finish on a shared or public computer.</li>
        <li>Don&apos;t share your password with anyone.</li>
        <li>Keep a lock on your phone if you use the site there.</li>
        <li>Only download the spreadsheet onto your own computer.</li>
      </Points>
    ),
  },
]

/** Plain-language help for the prayer minister, one section per part of the dashboard. */
export function AdminGuides() {
  return (
    <div className="animate-rise">
      <PageHeader
        title="Guides"
        description="Simple help for everything on this dashboard. Take your time. Nothing here can be broken by reading it."
      />

      <nav aria-labelledby="guides-contents" className="mb-8 rounded-2xl border border-border bg-card p-5 md:p-6">
        <h2 id="guides-contents" className="mb-3 flex items-center gap-2 text-[1.0625rem] font-semibold">
          <BookOpenTextIcon className="size-5 text-primary" aria-hidden="true" /> What would you like help with?
        </h2>
        <ul className="grid gap-1 sm:grid-cols-2">
          {GUIDES.map((g) => {
            const Icon = g.icon
            return (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="flex min-h-12 items-center gap-3 rounded-xl px-3 text-[1rem] font-medium text-primary-strong transition-colors hover:bg-primary-soft"
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  {g.title}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="flex flex-col gap-5">
        {GUIDES.map((g) => {
          const Icon = g.icon
          return (
            <section
              key={g.id}
              id={g.id}
              aria-labelledby={`${g.id}-title`}
              className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 md:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 id={`${g.id}-title`} className="font-heading text-[1.625rem] leading-tight font-medium">
                    {g.title}
                  </h2>
                  <p className="mt-1.5 text-[1.0625rem] text-[#405468]">{g.intro}</p>
                </div>
              </div>
              <div className="mt-5 flex max-w-3xl flex-col gap-4 text-[1.0625rem] leading-relaxed text-[#263a50]">
                {g.body}
              </div>
              <p className="mt-6">
                <a href="#guides-contents" className="text-[0.9375rem] font-medium text-primary-strong underline-offset-4 hover:underline">
                  Back to the list
                </a>
              </p>
            </section>
          )
        })}
      </div>
    </div>
  )
}
