import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanCrimeTitle,
  makeCaseNumber,
  rateSeverity,
  pickCategory,
} from '../src/crime.js';

const CATEGORIES = [
  'Suspicious',
  'Chaos',
  'Minor Grievance',
  'Repeat Offense',
  'Questionable',
  'Household Felony',
];

test('cleanCrimeTitle trims whitespace and collapses inner spaces', () => {
  assert.equal(cleanCrimeTitle('   knocked    over   mug  '), 'Knocked over mug');
  assert.equal(cleanCrimeTitle('\t\n  ate  all   cookies  \n'), 'Ate all cookies');
  assert.equal(cleanCrimeTitle('   '), '');
});

test('makeCaseNumber pads numbers into sarcastic case file labels', () => {
  assert.equal(makeCaseNumber(1), 'Case #001');
  assert.equal(makeCaseNumber(12), 'Case #012');
  assert.equal(makeCaseNumber(123), 'Case #123');
  assert.equal(makeCaseNumber(9999), 'Case #9999');
});

test('rateSeverity always returns an integer between 1 and 5', () => {
  const samples = [
    'ate the last cookie',
    'very quiet',
    'REALLY LOUD NOISE',
    'asdfqwer',
    'x',
    'stared at wall for two hours',
  ];

  for (const title of samples) {
    const rating = rateSeverity(title);
    assert.ok(Number.isInteger(rating), `rating ${rating} is not an integer`);
    assert.ok(rating >= 1 && rating <= 5, `rating ${rating} is out of bounds`);
  }
});

test('pickCategory returns a known silly category', () => {
  const samples = [
    'knocked the mug off the desk',
    'mystery smell',
    'ate the houseplant',
    'silence',
  ];

  for (const title of samples) {
    assert.ok(CATEGORIES.includes(pickCategory(title)), `unexpected category for ${title}`);
  }
});

test('pickCategory is deterministic for the same crime title', () => {
  const title = 'ate the last cookie';
  assert.equal(pickCategory(title), pickCategory(title));
});
