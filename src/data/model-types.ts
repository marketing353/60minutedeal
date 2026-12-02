export interface ModelContent {
  titleName: string;        // used in <title>/H1: "Used {titleName} for Sale in Simi Valley: N in Stock"
  shortName: string;        // "Grand Cherokee"
  body: 'SUV' | 'Truck' | 'Car' | 'Minivan';
  description: string;      // meta description; tokens as in opening
  opening: string;          // answer-first: tokens {n} {s} {isare} {range} {min} {max} {years} {first} {miles}
  stockHeading: string;
  yearsIntro: string;
  generations: { name: string; years: string; notes: string }[];
  trimsHeading: string;
  trims: string;
  recalls: { id: string; years: string; issue: string }[];
  checksHeading: string;
  checks: string[];
  worthIntro: string;
  pros: string[];
  cons: string[];
  specs?: { caption: string; head: string[]; rows: string[][] };
  guide?: { slug: string; label: string };
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
}
