import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatYearDisplay,
  computeAgeInYears,
  sortWondersChronologically,
  formatCoordinates,
  formatAnimatedMetric,
  getWrappedIndex,
  evaluateQuiz,
  computeFlightArcPoints,
} from './wondersLogic';

test('formatYearDisplay handles BCE and CE years accurately', () => {
  assert.equal(formatYearDisplay(-2560), '2,560 BCE');
  assert.equal(formatYearDisplay(-312), '312 BCE');
  assert.equal(formatYearDisplay(80), '80 CE');
  assert.equal(formatYearDisplay(1931), '1931 CE');
});

test('computeAgeInYears accounts for absence of Year 0', () => {
  assert.equal(computeAgeInYears(-2560, 2026), 4585);
  assert.equal(computeAgeInYears(1931, 2026), 95);
  assert.equal(computeAgeInYears(2026, 2026), 0);
});

test('sortWondersChronologically orders from oldest BCE to newest CE without mutating input', () => {
  const input = [
    { id: 'taj', yearBuilt: 1653 },
    { id: 'giza', yearBuilt: -2560 },
    { id: 'christ', yearBuilt: 1931 },
    { id: 'petra', yearBuilt: -312 },
    { id: 'colosseum', yearBuilt: 80 },
  ];
  const sorted = sortWondersChronologically(input);
  assert.deepEqual(
    sorted.map((item) => item.id),
    ['giza', 'petra', 'colosseum', 'taj', 'christ']
  );
  assert.equal(input[0].id, 'taj');
});

test('formatCoordinates formats northern, southern, eastern, and western hemispheres', () => {
  assert.equal(formatCoordinates(30.3285, 35.4444), '30.3285° N, 35.4444° E');
  assert.equal(formatCoordinates(-13.1631, -72.545), '13.1631° S, 72.5450° W');
  assert.equal(formatCoordinates(-22.9519, -43.2105), '22.9519° S, 43.2105° W');
});

test('formatAnimatedMetric supports years, decimals, prefixes, and suffixes', () => {
  assert.equal(formatAnimatedMetric(21196, { suffix: ' km' }), '21,196 km');
  assert.equal(formatAnimatedMetric(146.6, { decimals: 1, suffix: ' m' }), '146.6 m');
  assert.equal(formatAnimatedMetric(-700, { isYear: true }), '700 BCE');
  assert.equal(formatAnimatedMetric(1653, { isYear: true }), '1653 CE');
});

test('getWrappedIndex wraps seamlessly forward and backward', () => {
  assert.equal(getWrappedIndex(0, -1, 6), 5);
  assert.equal(getWrappedIndex(5, 1, 6), 0);
  assert.equal(getWrappedIndex(2, 1, 6), 3);
  assert.equal(getWrappedIndex(0, 1, 0), 0);
});

test('evaluateQuiz scores answers accurately and assigns curatorial ranks', () => {
  const correct = [0, 1, 2, 3, 0, 1, 2];

  const perfect = evaluateQuiz([0, 1, 2, 3, 0, 1, 2], correct);
  assert.equal(perfect.score, 7);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.rankTitle, 'Master Architectural Historian');

  const high = evaluateQuiz([0, 1, 2, 3, 0, 0, 0], correct);
  assert.equal(high.score, 5);
  assert.equal(high.percentage, 71);
  assert.equal(high.rankTitle, 'Distinguished World Explorer');

  const mid = evaluateQuiz([0, 1, 2, 0, 1, 2, 3], correct);
  assert.equal(mid.score, 3);
  assert.equal(mid.rankTitle, 'Field Cartographer');

  const low = evaluateQuiz([null, null, null, null, null, null, null], correct);
  assert.equal(low.score, 0);
  assert.equal(low.percentage, 0);
  assert.equal(low.rankTitle, 'Curious Traveler');
});

test('computeFlightArcPoints produces smooth curved arc starting and ending at exact endpoints', () => {
  const from: [number, number] = [30.3285, 35.4444];
  const to: [number, number] = [40.4319, 116.5704];
  const arc = computeFlightArcPoints(from, to, 20);
  assert.equal(arc.length, 21);
  assert.deepEqual(arc[0], from);
  assert.deepEqual(arc[20], to);
  // Midpoint should arch north above linear midpoint latitude
  const linearMidLat = (from[0] + to[0]) / 2;
  assert.ok(arc[10][0] > linearMidLat);
});

