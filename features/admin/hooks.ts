"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { useApi } from "@/components/providers/api-provider"
import type { ApproveInput, CancelSessionInput, DeclineInput, FollowUpInput, NoteInput } from "@/lib/api/contracts"
import type { AdminBooking, Attendance, BookingStatus } from "@/lib/domain/types"
import { qk } from "@/lib/query/keys"

export function useAdminBookings() {
  const api = useApi()
  return useQuery({ queryKey: qk.admin.bookings, queryFn: () => api.admin.listBookings(), staleTime: 15_000 })
}

export function useBlockedDates() {
  const api = useApi()
  return useQuery({ queryKey: qk.admin.blocked, queryFn: () => api.admin.listBlockedDates() })
}

export function usePeople() {
  const api = useApi()
  return useQuery({ queryKey: qk.admin.people, queryFn: () => api.admin.listPeople() })
}

export function usePerson(id: string | null) {
  const api = useApi()
  return useQuery({
    queryKey: qk.admin.person(id ?? ""),
    queryFn: () => api.admin.getPerson(id!),
    enabled: !!id,
  })
}

export function useAnalytics(months = 6) {
  const api = useApi()
  return useQuery({ queryKey: qk.admin.analytics(months), queryFn: () => api.admin.getAnalytics(months) })
}

/**
 * Status changes update the list instantly (optimistic), then reconcile
 * with the server. On failure the previous list is restored.
 */
function useStatusMutation<TInput>(
  mutationFn: (input: TInput) => Promise<AdminBooking>,
  idOf: (input: TInput) => string,
  nextStatus: BookingStatus | ((input: TInput) => BookingStatus)
) {
  const statusFor = (input: TInput) => (typeof nextStatus === "function" ? nextStatus(input) : nextStatus)
  const qc = useQueryClient()
  return useMutation({
    mutationFn,
    onMutate: async (input) => {
      await qc.cancelQueries({ queryKey: qk.admin.bookings })
      const previous = qc.getQueryData<AdminBooking[]>(qk.admin.bookings)
      qc.setQueryData<AdminBooking[]>(qk.admin.bookings, (list) =>
        list?.map((b) => (b.id === idOf(input) ? { ...b, status: statusFor(input) } : b))
      )
      return { previous }
    },
    onError: (_e, _input, ctx) => {
      if (ctx?.previous) qc.setQueryData(qk.admin.bookings, ctx.previous)
    },
    onSettled: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: qk.admin.all }),
        qc.invalidateQueries({ queryKey: qk.public.all }),
      ]),
  })
}

export function useApprove() {
  const api = useApi()
  return useStatusMutation((i: ApproveInput) => api.admin.approve(i), (i) => i.bookingId, "confirmed")
}

export function useDecline() {
  const api = useApi()
  return useStatusMutation((i: DeclineInput) => api.admin.decline(i), (i) => i.bookingId, "declined")
}

export function useRevertDecision() {
  const api = useApi()
  return useStatusMutation((id: string) => api.admin.revertDecision(id), (id) => id, "pending")
}

/** Cancels one approved session (the Thursday still runs); the visitor is emailed. */
export function useCancelSession() {
  const api = useApi()
  return useStatusMutation(
    (i: CancelSessionInput) => api.admin.cancelSession(i),
    (i) => i.bookingId,
    "cancelled_by_minister"
  )
}

export interface AttendanceInput {
  bookingId: string
  attendance: Attendance | null
}

/** Records (or clears) whether someone came. Instant in the UI, reconciled after. */
export function useSetAttendance() {
  const api = useApi()
  return useStatusMutation(
    ({ bookingId, attendance }: AttendanceInput) => api.admin.setAttendance(bookingId, attendance),
    (i) => i.bookingId,
    (i) => i.attendance ?? "confirmed"
  )
}

function useInvalidateAll() {
  const qc = useQueryClient()
  return () =>
    Promise.all([qc.invalidateQueries({ queryKey: qk.admin.all }), qc.invalidateQueries({ queryKey: qk.public.all })])
}

export function useBlockDate() {
  const api = useApi()
  const invalidate = useInvalidateAll()
  return useMutation({
    mutationFn: ({ date, reason }: { date: string; reason?: string }) => api.admin.blockDate(date, reason),
    onSettled: invalidate,
  })
}

export function useUnblockDate() {
  const api = useApi()
  const invalidate = useInvalidateAll()
  return useMutation({ mutationFn: (date: string) => api.admin.unblockDate(date), onSettled: invalidate })
}

/** Erases someone at their request. Everything about them leaves every list. */
export function useDeletePerson() {
  const api = useApi()
  const qc = useQueryClient()
  const invalidate = useInvalidateAll()
  return useMutation({
    mutationFn: (personId: string) => api.admin.deletePerson(personId),
    onSuccess: (_void, personId) => qc.removeQueries({ queryKey: qk.admin.person(personId) }),
    onSettled: invalidate,
  })
}

/** A personal email to someone who missed their session. */
export function useSendFollowUp() {
  const api = useApi()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: FollowUpInput) => api.admin.sendFollowUp(input),
    onSuccess: (updated) =>
      qc.setQueryData<AdminBooking[]>(qk.admin.bookings, (list) =>
        list?.map((b) => (b.id === updated.id ? updated : b))
      ),
    onSettled: () => qc.invalidateQueries({ queryKey: qk.admin.all }),
  })
}

/* ---------- Notes ---------- */

export function useNotes(personId?: string) {
  const api = useApi()
  return useQuery({
    queryKey: qk.admin.notes(personId),
    queryFn: () => api.admin.listNotes(personId ? { personId } : undefined),
  })
}

/** Notes show on the Notes page and on a person's history, so refresh both. */
function useInvalidateNotes() {
  const qc = useQueryClient()
  return () =>
    Promise.all([
      qc.invalidateQueries({ queryKey: ["admin", "notes"] }),
      qc.invalidateQueries({ queryKey: ["admin", "person"] }),
    ])
}

export function useCreateNote() {
  const api = useApi()
  const invalidate = useInvalidateNotes()
  return useMutation({ mutationFn: (input: NoteInput) => api.admin.createNote(input), onSettled: invalidate })
}

export function useUpdateNote() {
  const api = useApi()
  const invalidate = useInvalidateNotes()
  return useMutation({
    mutationFn: ({ noteId, ...input }: NoteInput & { noteId: string }) => api.admin.updateNote(noteId, input),
    onSettled: invalidate,
  })
}

export function useDeleteNote() {
  const api = useApi()
  const invalidate = useInvalidateNotes()
  return useMutation({ mutationFn: (noteId: string) => api.admin.deleteNote(noteId), onSettled: invalidate })
}
