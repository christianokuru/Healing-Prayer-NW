/**
 * Photos on the home page, saved in public/images so the site never depends
 * on another server. The ministry supplied hero, comfort and morningReading;
 * prayingHands is from Unsplash (free, no credit needed).
 */
export interface Photo {
  src: string
  alt: string
  /** Where the photo came from, when known. */
  photographer?: string
  url?: string
}


export const PHOTOS = {
  hero: {
    src: "/images/praying-silhouette.jpg",
    alt: "A man praying on a hilltop at sunset, with rays of light breaking through the clouds",
  },
  comfort: {
    src: "/images/lifted-by-the-hand.jpg",
    alt: "Jesus taking a person by the hand and lifting them up",
  },
  prayingHands: {
    src: "/images/praying-hands.jpg",
    alt: "Two people's hands clasped in prayer over an open Bible",
    photographer: "Tony Lomas",
    url: "https://unsplash.com/photos/two-people-holding-hands-over-a-book-on-a-table-iIzZ0Fw8wSQ",
  },
  morningReading: {
    src: "/images/reaching-hands.jpg",
    alt: "",
  },
} satisfies Record<string, Photo>
