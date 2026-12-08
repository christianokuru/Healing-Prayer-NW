/**
 * Scripture on the home page, worded exactly as the ministry gave it.
 * Change or add verses here; every section reads from this file.
 */
export interface Scripture {
  text: string
  reference: string
}

const verse = (text: string, reference: string): Scripture => ({ text, reference })

export const SCRIPTURE = {
  freedom: verse("It is for freedom that Christ has set us free.", "Galatians 5:1"),
  stripes: verse("By His stripes we are healed.", "Isaiah 53:5"),
  brokenhearted: verse(
    "He came to heal the brokenhearted, proclaim freedom to the captives, and open the prison door to those who are bound.",
    "Isaiah 61:1"
  ),
  forgives: verse(
    "He forgives all your iniquities, heals all your diseases, and redeems your life from destruction.",
    "Psalm 103:3-5"
  ),
  sameForever: verse("Jesus Christ is the same yesterday, today and forever.", "Hebrews 13:8"),
} as const
