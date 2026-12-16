import { SCHEDULE } from "@/lib/config/ministry"
import { adminStatus, canApprove, needsAttendance, occupiesSlot } from "@/lib/domain/booking-rules"
import { HOUR_MS, dateKey, sessionDaysBetween, slotEndIso, slotsForDay } from "@/lib/domain/time"
import type { AdminBooking, DisplayStatus } from "@/lib/domain/types"

/** Requests waiting for a decision, soonest session first. */
export const pendingRequests = (bookings: AdminBooking[], now: Date) =>
  bookings.filter((b) => canApprove(b, now)).sort((a, b) => a.slotStart.localeCompare(b.slotStart))

export type Urgency = "urgent" | "soon" | "later"

export function urgencyOf(slotStart: string, now: Date): Urgency {
  const hours = (new Date(slotStart).getTime() - now.getTime()) / HOUR_MS
  if (hours < SCHEDULE.minNoticeHours) return "urgent"
  if (hours < 24 * 7) return "soon"
  return "later"
}

/** The session day to feature on the overview: today (if not over) or the next one. */
export function currentSessionDay(now: Date): string {
  const [first] = sessionDaysBetween(now, new Date(now.getTime() + 8 * 24 * HOUR_MS)).filter((key) => {
    const last = slotsForDay(key).at(-1)!
    return new Date(slotEndIso(last)).getTime() > now.getTime()
  })
  return first
}

export type SlotRowState = DisplayStatus | "open" | "closed"

export interface DaySlotRow {
  start: string
  booking?: AdminBooking
  state: SlotRowState
}

/** The four slots of a day, each with the booking holding it (if any). */
export function daySlots(key: string, bookings: AdminBooking[], now: Date, blocked: boolean): DaySlotRow[] {
  const past = (iso: string) => new Date(iso).getTime() <= now.getTime()
  return slotsForDay(key).map((start) => {
    const here = bookings.filter((b) => b.slotStart === start)
    // A cancelled Thursday still shows who was booked; a single cancelled session frees its time.
    const holder =
      here.find(occupiesSlot) ?? (blocked ? here.find((b) => b.status === "cancelled_by_minister") : undefined)
    if (holder) return { start, booking: holder, state: adminStatus(holder, now) }
    if (blocked) return { start, state: "closed" }
    const bookable = new Date(start).getTime() - now.getTime() >= SCHEDULE.minNoticeHours * HOUR_MS
    return { start, state: past(start) || !bookable ? "closed" : "open" }
  })
}

export function bookingsOnDay(bookings: AdminBooking[], key: string) {
  return bookings.filter((b) => dateKey(b.slotStart) === key)
}

/** Sessions that already happened, newest first: the history list. */
export function pastSessions(bookings: AdminBooking[], now: Date) {
  return bookings
    .filter((b) => new Date(b.slotStart).getTime() <= now.getTime())
    .map((b) => ({ ...b, display: adminStatus(b, now) }))
    .sort((a, b) => b.slotStart.localeCompare(a.slotStart))
}

export interface AttendanceDay {
  date: string
  bookings: AdminBooking[]
}

/** How long someone marked "didn't come" stays in the attendance card, for a follow-up email. */
export const FOLLOW_UP_DAYS = 14

const isRecentNoShow = (b: AdminBooking, now: Date) =>
  b.status === "no_show" && now.getTime() - new Date(b.slotStart).getTime() <= FOLLOW_UP_DAYS * 24 * HOUR_MS

/** Started sessions with no attendance recorded yet: the badge count. */
export const unmarkedCount = (bookings: AdminBooking[], now: Date) =>
  bookings.filter((b) => needsAttendance(b, now)).length

/**
 * The attendance card: sessions still to mark, plus recent no-shows so the
 * minister can email them. Grouped by Thursday, newest first.
 */
export function attendanceDays(bookings: AdminBooking[], now: Date): AttendanceDay[] {
  const byDay = new Map<string, AdminBooking[]>()
  bookings
    .filter((b) => needsAttendance(b, now) || isRecentNoShow(b, now))
    .sort((a, b) => a.slotStart.localeCompare(b.slotStart))
    .forEach((b) => {
      const key = dateKey(b.slotStart)
      byDay.set(key, [...(byDay.get(key) ?? []), b])
    })
  return [...byDay.entries()]
    .map(([date, list]) => ({ date, bookings: list }))
    .sort((a, b) => b.date.localeCompare(a.date))
}
