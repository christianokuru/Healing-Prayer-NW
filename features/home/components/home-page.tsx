import { Hero } from "./hero"
import {
  ClosingInvitation,
  ExpectSection,
  FactsStrip,
  OurRoleSection,
  ScriptureBand,
  ScriptureTrio,
  TestimoniesSection,
  VisitSection,
  WhoWePrayForSection,
} from "./sections"

/**
 * The public welcome, in the ministry's own words: Christ our Healer, who we
 * pray for, what happens in a session, our role, the scriptures the ministry
 * stands on, testimonies, and an invitation to book.
 * Pale blue and white sections alternate; gold is kept for small accents.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <WhoWePrayForSection />
      <ExpectSection />
      <ScriptureBand />
      <OurRoleSection />
      <ScriptureTrio />
      <TestimoniesSection />
      <VisitSection />
      <ClosingInvitation />
    </>
  )
}
