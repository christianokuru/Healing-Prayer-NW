/**
 * Photos on the home page, saved in public/images (1600px wide) so the site
 * never depends on another server. All free under the Unsplash License
 * (https://unsplash.com/license): no fee, no permission and no credit needed.
 * The photographer and original page are kept here for reference.
 */
export interface Photo {
  src: string
  alt: string
  photographer: string
  /** The photo's page on Unsplash. */
  url: string
}


export const PHOTOS = {
  hero: {
    src: "/images/sunlit-field.jpg",
    alt: "Morning sunlight streaming across a green field",
    photographer: "Sara Kurfeß",
    url: "https://unsplash.com/photos/sun-rays-on-green-grass-field-ltE8bDLjX9E",
  },
  comfort: {
    src: "/images/praying-together.jpg",
    alt: "Women praying together, one resting a hand gently on another's shoulder",
    photographer: "Rosie Sun",
    url: "https://unsplash.com/photos/four-women-looking-down-rTwhmFSoXC8",
  },
  prayingHands: {
    src: "/images/praying-hands.jpg",
    alt: "Two people's hands clasped in prayer over an open Bible",
    photographer: "Tony Lomas",
    url: "https://unsplash.com/photos/two-people-holding-hands-over-a-book-on-a-table-iIzZ0Fw8wSQ",
  },
  morningReading: {
    src: "/images/bible-by-water.jpg",
    alt: "An open Bible on a wooden dock by still water at sunrise",
    photographer: "Aaron Burden",
    url: "https://unsplash.com/photos/book-on-top-of-table-and-body-of-water-535Npq1wFG8",
  },
} satisfies Record<string, Photo>
