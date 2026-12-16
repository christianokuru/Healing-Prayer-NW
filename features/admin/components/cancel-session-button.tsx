"use client"

import { cn } from "cn"
import { CalendarXIcon } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { Field } from "@/components/forms/field"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { errorMessage } from "@/lib/api/errors"
import { LIMITS } from "@/lib/config/ministry"
import { fmt } from "@/lib/domain/time"
import type { AdminBooking } from "@/lib/domain/types"

import { useCancelSession } from "../hooks"

/**
 * Cancels one approved session. The rest of the Thursday keeps running, and the
 * freed time opens for others. To cancel the whole day, use "Cancel this Thursday".
 */
export function CancelSessionButton({ booking, className }: { booking: AdminBooking; className?: string }) {
  const cancel = useCancelSession()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState("")
  const name = booking.visitor.fullName
  const when = `${fmt.dateLong(booking.slotStart)} at ${fmt.time(booking.slotStart)}`

  const onConfirm = () =>
    cancel.mutateAsync({ bookingId: booking.id, message: message.trim() || undefined }).then(
      () => {
        setOpen(false)
        setMessage("")
        toast.success(`Cancelled. ${name.split(" ")[0]} will get an email letting them know.`)
      },
      (e) => toast.error(errorMessage(e))
    )

  return (
    <>
      <Button size="sm" variant="outline" className={cn(className)} onClick={() => setOpen(true)}>
        <CalendarXIcon aria-hidden="true" /> Cancel this session
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        tone="danger"
        title={`Cancel ${name}'s session?`}
        description={`${when}. They'll get an email saying it's cancelled, with a link to choose another time. The other sessions that evening aren't affected. This can't be undone.`}
        confirmLabel="Cancel session"
        cancelLabel="Keep session"
        pending={cancel.isPending}
        onConfirm={onConfirm}
      >
        <Field label={<>Add a personal message <span className="font-normal text-muted-foreground">(optional)</span></>}>
          {({ id }) => (
            <Textarea
              id={id}
              maxLength={LIMITS.declineMessageMax}
              className="min-h-24"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="For example: I'm unwell that evening. I'm so sorry."
            />
          )}
        </Field>
      </ConfirmDialog>
    </>
  )
}
