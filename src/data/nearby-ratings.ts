// Exact review counts from Google's public nearby-attraction listing.
// The date records when the listing was consulted.
const source = "https://www.google.com.py/travel/hotels/entity/ChkI3InZ9tnMgvQpGg0vZy8xMWJ4ZmpseThtEAE";
const accessedOn = "2026-12-10";

interface RatingSnapshot {
  score: number;
  count: number;
  source: string;
  accessedOn: string;
}

const ratings: Record<string, RatingSnapshot> = {
  "mogote-bayo": { score: 4.7, count: 115, source, accessedOn },
  "museo-kurteff": { score: 4.2, count: 185, source, accessedOn },
  "salto-del-tabaquillo": { score: 4.7, count: 256, source, accessedOn },
};

export function getNearbyRating(slug: string): RatingSnapshot | undefined {
  return ratings[slug];
}
