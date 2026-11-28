import { cn } from "cn"

import { TRANSLATION, type Scripture } from "../scripture"

interface VerseProps {
  verse: Scripture
  className?: string
  size?: "md" | "lg"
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
          size === "lg" ? "text-[26px] md:text-[38px]" : "text-[20px] md:text-[23px]"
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
        {verse.reference}{" "}
        <span className={cn("font-normal normal-case", onDark ? "text-white/70" : "text-muted-foreground")}>
          ({TRANSLATION})
        </span>
      </figcaption>
    </figure>
  )
}
