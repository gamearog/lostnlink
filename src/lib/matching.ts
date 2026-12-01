import type {
  ImageSignature,
  ItemReport,
  MatchBreakdown,
  MatchCandidate,
} from "./types";

const STOP_WORDS = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "in",
  "on",
  "at",
  "to",
  "for",
  "of",
  "with",
  "near",
  "by",
  "from",
  "around",
  "left",
  "lost",
  "found",
  "item",
  "my",
  "it",
  "is",
  "was",
  "has",
  "have",
  "had",
  "inside",
  "small",
  "some",
  "very",
  "slightly",
]);

const SYNONYM_MAP: Record<string, string[]> = {
  laptop: ["macbook", "notebook", "computer", "ultrabook"],
  macbook: ["laptop", "notebook", "apple"],
  backpack: ["bag", "rucksack", "knapsack", "pack"],
  bag: ["backpack", "tote", "satchel", "duffel", "pouch"],
  tote: ["bag", "canvas"],
  headphones: ["earbuds", "airpods", "earphones", "headset", "audio"],
  airpods: ["earbuds", "headphones", "apple", "case"],
  wallet: ["cardholder", "billfold", "purse", "leather"],
  keys: ["keychain", "fob", "key", "keyring", "lanyard"],
  glasses: ["spectacles", "eyewear", "sunglasses", "frames"],
  watch: ["timepiece", "smartwatch", "chronograph", "strap"],
  navy: ["blue", "darkblue", "indigo", "midnight"],
  black: ["charcoal", "obsidian", "dark", "matte"],
  tan: ["camel", "cognac", "brown", "leather", "beige"],
  silver: ["grey", "gray", "aluminum", "titanium", "metallic"],
  gold: ["champagne", "brass", "warm"],
  teal: ["green", "turquoise", "sage"],
  library: ["reading", "study", "hall", "atrium"],
  station: ["platform", "terminal", "rail", "concourse", "transit"],
  cafe: ["coffee", "espresso", "bistro", "roastery"],
};

function normalizeToken(raw: string): string {
  const clean = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (clean.length <= 2) return clean;
  if (clean.endsWith("ies") && clean.length > 4) return clean.slice(0, -3) + "y";
  if (clean.endsWith("es") && clean.length > 4) return clean.slice(0, -2);
  if (clean.endsWith("s") && clean.length > 3) return clean.slice(0, -1);
  return clean;
}

function tokenizeWithSynonyms(text: string): {
  baseTokens: Set<string>;
  weightedMap: Map<string, number>;
} {
  const words = text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .map(normalizeToken)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));

  const baseTokens = new Set<string>(words);
  const weightedMap = new Map<string, number>();

  for (const w of words) {
    weightedMap.set(w, (weightedMap.get(w) ?? 0) + 1);
    const syns = SYNONYM_MAP[w];
    if (syns) {
      for (const s of syns) {
        const ns = normalizeToken(s);
        weightedMap.set(ns, Math.max(weightedMap.get(ns) ?? 0, 0.6));
      }
    }
  }

  return { baseTokens, weightedMap };
}

function cosineSimilarityMap(
  a: Map<string, number>,
  b: Map<string, number>
): number {
  if (a.size === 0 || b.size === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [k, v] of a.entries()) {
    normA += v * v;
    const bv = b.get(k);
    if (bv) dot += v * bv;
  }
  for (const v of b.values()) {
    normB += v * v;
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function cosineSimilarityVec(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function computeVisualScore(
  lost: ItemReport,
  found: ItemReport
): { score: number; notes: string } {
  let score = 0;
  const reasons: string[] = [];

  if (lost.imageSignature && found.imageSignature) {
    const colorSim = cosineSimilarityVec(
      lost.imageSignature.colorHistogram,
      found.imageSignature.colorHistogram
    );
    const spatialSim = cosineSimilarityVec(
      lost.imageSignature.spatialGrid,
      found.imageSignature.spatialGrid
    );
    const blended = colorSim * 0.62 + spatialSim * 0.38;
    score = Math.round(blended * 100);
    reasons.push(
      `Histogram ${(colorSim * 100).toFixed(0)}% · silhouette ${(spatialSim * 100).toFixed(0)}%`
    );
  } else {
    // Fallback visual compatibility derived from category + color attributes
    const sameCat = lost.category === found.category ? 0.55 : 0.15;
    const lostCol = tokenizeWithSynonyms(lost.colour);
    const foundCol = tokenizeWithSynonyms(found.colour);
    const colSim = cosineSimilarityMap(lostCol.weightedMap, foundCol.weightedMap);
    score = Math.round((sameCat + colSim * 0.42) * 100);
    reasons.push(
      lost.photoDataUrl || found.photoDataUrl
        ? "Single-photo attribute comparison"
        : "Color & silhouette attribute comparison"
    );
  }

  // Category alignment bonus/guard
  if (lost.category === found.category) {
    score = Math.min(99, Math.max(score, 58));
    reasons.unshift(`Same category (${lost.category})`);
  } else {
    score = Math.round(score * 0.62);
    reasons.unshift("Cross-category visual match");
  }

  return {
    score: Math.max(5, Math.min(99, score)),
    notes: reasons.join(" · "),
  };
}

export function computeMatchBreakdown(
  lost: ItemReport,
  found: ItemReport
): MatchBreakdown {
  // 1. Visual Similarity
  const visual = computeVisualScore(lost, found);

  // 2. Semantic Text Compatibility
  const lostText = [
    lost.title,
    lost.category,
    lost.colour,
    lost.brand ?? "",
    lost.description,
  ].join(" ");
  const foundText = [
    found.title,
    found.category,
    found.colour,
    found.brand ?? "",
    found.visibleCharacteristics ?? "",
    found.description,
  ].join(" ");

  const lostTokens = tokenizeWithSynonyms(lostText);
  const foundTokens = tokenizeWithSynonyms(foundText);
  const rawSemantic = cosineSimilarityMap(
    lostTokens.weightedMap,
    foundTokens.weightedMap
  );

  // Collect overlapping meaningful base tokens for explainability
  const matchedTerms: string[] = [];
  for (const t of lostTokens.baseTokens) {
    if (foundTokens.baseTokens.has(t)) {
      matchedTerms.push(t);
    } else {
      const syns = SYNONYM_MAP[t] ?? [];
      if (syns.some((s) => foundTokens.baseTokens.has(normalizeToken(s)))) {
        matchedTerms.push(t);
      }
    }
  }

  const brandBonus =
    lost.brand &&
    found.brand &&
    lost.brand.trim().toLowerCase() === found.brand.trim().toLowerCase()
      ? 0.14
      : 0;

  const semanticScore = Math.max(
    8,
    Math.min(99, Math.round((rawSemantic * 0.9 + brandBonus) * 100))
  );

  // 3. Location Compatibility
  const distanceKm = haversineKm(
    lost.location.lat,
    lost.location.lng,
    found.location.lat,
    found.location.lng
  );
  const sameZone =
    lost.location.zone.toLowerCase() === found.location.zone.toLowerCase();

  // Exponential decay over 5 km radius, boosted by matching zone
  const geoDecay = Math.exp(-distanceKm / 1.8);
  const rawLoc = sameZone ? Math.max(0.88, geoDecay) : geoDecay * 0.92;
  const locationScore = Math.max(8, Math.min(99, Math.round(rawLoc * 100)));

  const locationNotes = sameZone
    ? `Same zone (${found.location.zone}) · ${distanceKm < 0.1 ? "< 100 m" : `${distanceKm.toFixed(2)} km`}`
    : `${distanceKm.toFixed(2)} km apart (${lost.location.zone} → ${found.location.zone})`;

  // 4. Date & Time Compatibility
  const lostMs = new Date(lost.occurredAt).getTime();
  const foundMs = new Date(found.occurredAt).getTime();
  const deltaHours = (foundMs - lostMs) / (1000 * 60 * 60);

  let dateFactor = 0.25;
  let dateNotes = "";

  if (deltaHours >= -3 && deltaHours <= 24) {
    // Found shortly after (or within 3h clock tolerance of) lost time
    dateFactor = 0.96 - Math.max(0, deltaHours) * 0.005;
    dateNotes =
      deltaHours < 0
        ? "Within 3h recall window"
        : `Found ${Math.max(1, Math.round(deltaHours))}h after reported loss`;
  } else if (deltaHours > 24 && deltaHours <= 24 * 14) {
    const days = deltaHours / 24;
    dateFactor = Math.max(0.45, 0.85 - days * 0.03);
    dateNotes = `Found ${Math.round(days)} day${Math.round(days) === 1 ? "" : "s"} later`;
  } else if (deltaHours < -3) {
    dateFactor = 0.15;
    dateNotes = `Found ${Math.abs(Math.round(deltaHours))}h before reported loss`;
  } else {
    dateFactor = 0.3;
    dateNotes = `Found ${Math.round(deltaHours / 24)} days later`;
  }

  const dateScore = Math.max(10, Math.min(99, Math.round(dateFactor * 100)));

  // Composite weighted score
  const overallScore = Math.round(
    visual.score * 0.36 +
      semanticScore * 0.3 +
      locationScore * 0.2 +
      dateScore * 0.14
  );

  const confidenceLabel =
    overallScore >= 82
      ? "HIGH ALIGNMENT"
      : overallScore >= 65
        ? "STRONG CANDIDATE"
        : "WORTH REVIEWING";

  return {
    visualScore: visual.score,
    semanticScore,
    locationScore,
    dateScore,
    overallScore,
    distanceKm,
    timeDeltaHours: deltaHours,
    matchedTerms: matchedTerms.slice(0, 6),
    visualNotes: visual.notes,
    locationNotes,
    dateNotes,
    confidenceLabel,
  };
}

export function computeAllMatches(
  reports: ItemReport[],
  threshold = 50
): MatchCandidate[] {
  const lostReports = reports.filter(
    (r) => r.kind === "lost" && r.status !== "recovered"
  );
  const foundReports = reports.filter(
    (r) => r.kind === "found" && r.status !== "recovered"
  );

  const candidates: MatchCandidate[] = [];

  for (const lost of lostReports) {
    for (const found of foundReports) {
      const breakdown = computeMatchBreakdown(lost, found);
      if (breakdown.overallScore >= threshold) {
        candidates.push({
          id: `match_${lost.id}_${found.id}`,
          lostReport: lost,
          foundReport: found,
          breakdown,
        });
      }
    }
  }

  return candidates.sort(
    (a, b) => b.breakdown.overallScore - a.breakdown.overallScore
  );
}

/**
 * Browser-side visual fingerprint extraction using an offscreen Canvas.
 * Produces a 12-bin color histogram and a 4x4 luminance spatial grid.
 */
export async function extractImageSignature(
  dataUrl: string
): Promise<ImageSignature> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve({
        colorHistogram: new Array(12).fill(1 / 12),
        spatialGrid: new Array(16).fill(0.5),
        dominantHex: "#3C8C86",
      });
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 32;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("No 2D context");

        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        // 12 bins: 3x R-level + 3x G-level + 3x B-level + 3x Luminance-level
        const hist = new Array(12).fill(0);
        const grid = new Array(16).fill(0);
        const gridCounts = new Array(16).fill(0);
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let centerCount = 0;

        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const idx = (y * size + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];
            if (a < 30) continue;

            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            hist[Math.min(2, Math.floor((r / 256) * 3))] += 1;
            hist[3 + Math.min(2, Math.floor((g / 256) * 3))] += 1;
            hist[6 + Math.min(2, Math.floor((b / 256) * 3))] += 1;
            hist[9 + Math.min(2, Math.floor(lum * 3))] += 1;

            const gx = Math.min(3, Math.floor((x / size) * 4));
            const gy = Math.min(3, Math.floor((y / size) * 4));
            const cell = gy * 4 + gx;
            grid[cell] += lum;
            gridCounts[cell] += 1;

            if (x >= 8 && x < 24 && y >= 8 && y < 24) {
              sumR += r;
              sumG += g;
              sumB += b;
              centerCount += 1;
            }
          }
        }

        const total = hist.reduce((s, v) => s + v, 0) || 1;
        const normHist = hist.map((v) => Number((v / total).toFixed(4)));
        const normGrid = grid.map((v, i) =>
          gridCounts[i] > 0 ? Number((v / gridCounts[i]).toFixed(4)) : 0.5
        );

        const avgR = centerCount ? Math.round(sumR / centerCount) : 60;
        const avgG = centerCount ? Math.round(sumG / centerCount) : 140;
        const avgB = centerCount ? Math.round(sumB / centerCount) : 134;
        const toHex = (n: number) => n.toString(16).padStart(2, "0");

        resolve({
          colorHistogram: normHist,
          spatialGrid: normGrid,
          dominantHex: `#${toHex(avgR)}${toHex(avgG)}${toHex(avgB)}`,
        });
      } catch {
        resolve({
          colorHistogram: new Array(12).fill(1 / 12),
          spatialGrid: new Array(16).fill(0.5),
          dominantHex: "#3C8C86",
        });
      }
    };
    img.onerror = () => {
      resolve({
        colorHistogram: new Array(12).fill(1 / 12),
        spatialGrid: new Array(16).fill(0.5),
        dominantHex: "#3C8C86",
      });
    };
    img.src = dataUrl;
  });
}
