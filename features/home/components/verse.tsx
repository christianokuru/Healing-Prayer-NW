import { cn } from "cn"

import type { Scripture } from "../scripture"

interface VerseProps {
  verse: Scripture
  className?: string
  size?: "sm" | "md" | "lg"
  align?: "left" | "center"
  /** `dark` for verses set over a photo or the deep blue panels. */
  tone?: "light" | "dark"
}

/** A Bible verse set in the serif, with its reference in the gold accent. */
export function Verse({ verse, className, size = "md", align = "center", tone = "light" }: VerseProps) {
  const onDark = tone === "dark"
  return (
    <figure className={cn(align === "center" && "text-center", className)}>
      <blockquote
        className={cn(
          "font-heading leading-snug italic",
          onDark ? "text-white" : "text-[#142a40]",
          size === "lg"
            ? "text-[1.625rem] md:text-[2.375rem]"
            : size === "sm"
              ? "text-[1.125rem] md:text-[1.25rem]"
              : "text-[1.25rem] md:text-[1.4375rem]"
        )}
      >
        “{verse.text}”
      </blockquote>
      <figcaption
        className={cn(
          "mt-4 text-sm font-semibold tracking-[0.1em] uppercase",
          onDark ? "text-gold" : "text-gold-strong"
        )}
      >
        {verse.reference}
      </figcaption>
    </figure>
  )
}
