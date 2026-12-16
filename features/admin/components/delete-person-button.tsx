"use client"

import { Trash2Icon } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { Field } from "@/components/forms/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { errorMessage } from "@/lib/api/errors"

import { useDeletePerson } from "../hooks"

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/**
 * Erases everything about one person, when they ask (privacy notice). Typing their
 * name to confirm keeps a slip of the finger from deleting the wrong person.
 */
export function DeletePersonButton({
  person,
  onDeleted,
}: {
  person: { id: string; fullName: string }
  onDeleted: () => void
}) {
  const remove = useDeletePerson()
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState("")

  const onConfirm = () =>
    remove.mutateAsync(person.id).then(
      () => {
        setOpen(false)
        onDeleted()
        toast.success(`${person.fullName}'s data has been deleted.`)
      },
      (e) => toast.error(errorMessage(e))
    )

  return (
    <>
      <Button
        variant="destructive-outline"
        size="sm"
        onClick={() => {
          setTyped("")
          setOpen(true)
        }}
      >
        <Trash2Icon aria-hidden="true" /> Delete this person&apos;s data
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        tone="danger"
        title={`Delete everything about ${person.fullName}?`}
        description="Their details, every booking and prayer point, your notes about them and their emails are erased for good. Any upcoming session is removed without an email, so let them know yourself. This can't be undone."
        confirmLabel="Delete for good"
        cancelLabel="Keep their data"
        pending={remove.isPending}
        confirmDisabled={!same(typed, person.fullName)}
        onConfirm={onConfirm}
      >
        <Field label={<>Type their name to confirm: <strong>{person.fullName}</strong></>}>
          {({ id }) => (
            <Input id={id} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
          )}
        </Field>
      </ConfirmDialog>
    </>
  )
}
