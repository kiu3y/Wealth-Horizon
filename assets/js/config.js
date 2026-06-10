/**
 * Application constants and configuration.
 */

export const RISK_RATES = {
  low: 0.05,
  medium: 0.07,
  high: 0.09,
};

export const DEFAULT_GOAL = 9600000;

export const AVATAR_SEEDS = {
  1: 'Felix',
  2: 'Aneka',
  3: 'Midnight',
};

export const FORM_FIELD_IDS = [
  'userName',
  'currentAge',
  'retireAge',
  'yearsPostRetire',
  'monthlySavings',
  'targetAmount',
  'annualIncrement',
  'desiredPension',
];

export const STORAGE_KEY = 'livvo-simulator-form';

export const CHART_COLORS = {
  projection: '#0ea5e9',
  projectionFill: 'rgba(14, 165, 233, 0.05)',
  goal: '#f87171',
  delay: '#f97316',
};
