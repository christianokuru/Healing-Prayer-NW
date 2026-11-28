import { Hero } from "./hero"
import {
  CarryingSection,
  ClosingInvitation,
  ExpectSection,
  FactsStrip,
  SafePlaceSection,
  ScriptureBand,
  ScriptureTrio,
  VisitSection,
} from "./sections"

/**
 * The public welcome: speaks to what people carry, explains gently what
 * happens and why it's safe, and invites them to book. Scripture throughout.
 * Pale blue and white sections alternate; gold is kept for small accents.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <CarryingSection />
      <ExpectSection />
      <ScriptureBand />
      <SafePlaceSection />
      <ScriptureTrio />
      <VisitSection />
      <ClosingInvitation />
    </>
  )
}
