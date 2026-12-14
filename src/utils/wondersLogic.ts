export interface QuizEvaluation {
  score: number;
  total: number;
  percentage: number;
  rankTitle: string;
  rankSummary: string;
}

/**
 * Formats an astronomical/historical year integer into editorial BCE/CE notation.
 * Negative numbers represent BCE; positive numbers represent CE.
 */
export function formatYearDisplay(year: number): string {
  if (year < 0) {
    return `${Math.abs(year).toLocaleString('en-US')} BCE`;
  }
  return `${year} CE`;
}

/**
 * Computes approximate age in years from a historical construction year,
 * accounting for the absence of a Year 0 between 1 BCE and 1 CE.
 */
export function computeAgeInYears(yearBuilt: number, referenceYear = 2026): number {
  if (yearBuilt < 0) {
    return referenceYear - yearBuilt - 1;
  }
  return Math.max(0, referenceYear - yearBuilt);
}

/**
 * Returns a new array of wonders sorted chronologically from oldest to newest.
 */
export function sortWondersChronologically<T extends { yearBuilt: number }>(
  items: readonly T[]
): T[] {
  return [...items].sort((a, b) => a.yearBuilt - b.yearBuilt);
}

/**
 * Formats decimal latitude and longitude into classical cartographic strings.
 */
export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

/**
 * Formats an animated counter value with optional decimal precision and unit suffix.
 */
export function formatAnimatedMetric(
  value: number,
  options: { decimals?: number; prefix?: string; suffix?: string; isYear?: boolean } = {}
): string {
  const { decimals = 0, prefix = '', suffix = '', isYear = false } = options;

  if (isYear) {
    const rounded = Math.round(value);
    if (rounded < 0) {
      return `${Math.abs(rounded)} BCE`;
    }
    return `${rounded} CE`;
  }

  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return `${prefix}${formatted}${suffix}`;
}

/**
 * Computes safe wrap-around index for galleries and lightboxes.
 */
export function getWrappedIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return ((current + delta) % length + length) % length;
}

/**
 * Evaluates the Seven Wonders quiz and returns score, percentage, and curatorial rank.
 */
export function evaluateQuiz(
  selectedAnswers: readonly (number | null)[],
  correctIndices: readonly number[]
): QuizEvaluation {
  const total = correctIndices.length;
  let score = 0;

  for (let i = 0; i < total; i++) {
    if (selectedAnswers[i] !== null && selectedAnswers[i] === correctIndices[i]) {
      score += 1;
    }
  }

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let rankTitle = 'Curious Traveler';
  let rankSummary =
    'Your expedition is just beginning. Revisit the historical essays and cartographic notes to uncover deeper architectural secrets.';

  if (percentage === 100) {
    rankTitle = 'Master Architectural Historian';
    rankSummary =
      'A flawless score. You command the chronology, engineering, and cultural legacy of every monument across five continents.';
  } else if (percentage >= 70) {
    rankTitle = 'Distinguished World Explorer';
    rankSummary =
      'Remarkable command of world heritage. Only the rarest archival details escaped your eye.';
  } else if (percentage >= 42) {
    rankTitle = 'Field Cartographer';
    rankSummary =
      'A solid foundation across ancient and modern wonders, with fascinating discoveries still waiting along the timeline.';
  }

  return {
    score,
    total,
    percentage,
    rankTitle,
    rankSummary,
  };
}

/**
 * Generates smooth curved quadratic Bezier latitude/longitude waypoints between
 * two map coordinates for animated flight-path arcs across the world atlas.
 */
export function computeFlightArcPoints(
  from: [number, number],
  to: [number, number],
  segments = 28
): [number, number][] {
  if (segments < 2) return [from, to];

  const [lat1, lng1] = from;
  const [lat2, lng2] = to;

  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;
  const dLat = lat2 - lat1;
  const dLng = lng2 - lng1;
  const dist = Math.hypot(dLat, dLng);

  // Subtle poleward arc lift proportional to route span
  const lift = Math.min(26, Math.max(4, dist * 0.22));
  const controlLat = Math.max(-75, Math.min(78, midLat + lift));
  const controlLng = midLng;

  const points: [number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const inv = 1 - t;
    const lat = inv * inv * lat1 + 2 * inv * t * controlLat + t * t * lat2;
    const lng = inv * inv * lng1 + 2 * inv * t * controlLng + t * t * lng2;
    points.push([Number(lat.toFixed(4)), Number(lng.toFixed(4))]);
  }
  return points;
}

