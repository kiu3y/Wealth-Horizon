/**
 * Financial simulation and projection calculations.
 */

import { DEFAULT_GOAL, RISK_RATES } from './config.js';

/**
 * @typedef {Object} SimulationInputs
 * @property {string} name
 * @property {string} avatar
 * @property {number} currentAge
 * @property {number} retireAge
 * @property {number} yearsPostRetire
 * @property {number} monthlySavings
 * @property {number} targetAmount
 * @property {number} desiredPension
 * @property {number} annualIncrement
 * @property {string} riskProfile
 */

/**
 * @typedef {Object} SimulationResults
 * @property {number} totalAccumulated
 * @property {number} totalContributed
 * @property {number} interestEarned
 * @property {number} monthlyPension
 * @property {number} yearsToSave
 * @property {number} goal
 * @property {number} shortfall
 * @property {'manual' | 'pension'} calculationMode
 * @property {number} requiredStartMonthly
 * @property {number[]} dataAccumulated
 * @property {number[]} labelsYear
 */

/**
 * Resolves annual rate from risk profile.
 * @param {string} riskProfile
 * @returns {number}
 */
export function getAnnualRate(riskProfile) {
  return RISK_RATES[riskProfile] ?? RISK_RATES.medium;
}

/**
 * Projects accumulation over the savings horizon.
 * @param {SimulationInputs} inputs
 * @param {number} annualRate
 * @returns {{ totalAccumulated: number, totalContributed: number, labelsYear: number[], dataAccumulated: number[], yearsToSave: number }}
 */
export function projectAccumulation(inputs, annualRate) {
  const yearsToSave = inputs.retireAge - inputs.currentAge;
  let totalAccumulated = 0;
  let totalContributed = 0;
  let currentMonthlyContribution = inputs.monthlySavings;

  const labelsYear = [];
  const dataAccumulated = [];

  for (let year = 1; year <= yearsToSave; year++) {
    for (let month = 1; month <= 12; month++) {
      totalAccumulated += currentMonthlyContribution;
      totalContributed += currentMonthlyContribution;
      totalAccumulated *= 1 + annualRate / 12;
    }
    currentMonthlyContribution *= 1 + inputs.annualIncrement;
    labelsYear.push(inputs.currentAge + year);
    dataAccumulated.push(totalAccumulated);
  }

  return { totalAccumulated, totalContributed, labelsYear, dataAccumulated, yearsToSave };
}

/**
 * Determines goal amount based on calculation mode.
 * @param {SimulationInputs} inputs
 * @param {number} monthsPostRetire
 * @returns {{ goal: number, calculationMode: 'manual' | 'pension' }}
 */
export function determineGoal(inputs, monthsPostRetire) {
  if (inputs.desiredPension > 0) {
    return {
      goal: inputs.desiredPension * monthsPostRetire,
      calculationMode: 'pension',
    };
  }

  return {
    goal: inputs.targetAmount > 0 ? inputs.targetAmount : DEFAULT_GOAL,
    calculationMode: 'manual',
  };
}

/**
 * Calculates required starting monthly contribution to reach goal.
 * @param {SimulationInputs} inputs
 * @param {number} annualRate
 * @param {number} goal
 * @param {number} yearsToSave
 * @returns {number}
 */
export function calculateRequiredMonthly(inputs, annualRate, goal, yearsToSave) {
  let factorAccumulated = 0;
  let factorContribution = 1;

  for (let year = 1; year <= yearsToSave; year++) {
    for (let month = 1; month <= 12; month++) {
      factorAccumulated += factorContribution;
      factorAccumulated *= 1 + annualRate / 12;
    }
    factorContribution *= 1 + inputs.annualIncrement;
  }

  return goal / (factorAccumulated || 1);
}

/**
 * Runs the full retirement simulation.
 * @param {SimulationInputs} inputs
 * @returns {{ results: SimulationResults, annualRate: number }}
 */
export function calculateSimulation(inputs) {
  const annualRate = getAnnualRate(inputs.riskProfile);
  const monthsPostRetire = inputs.yearsPostRetire * 12;

  const {
    totalAccumulated,
    totalContributed,
    labelsYear,
    dataAccumulated,
    yearsToSave,
  } = projectAccumulation(inputs, annualRate);

  const { goal, calculationMode } = determineGoal(inputs, monthsPostRetire);
  const shortfall = Math.max(0, goal - totalAccumulated);
  const monthlyPensionProjected = totalAccumulated / monthsPostRetire;
  const requiredStartMonthly = calculateRequiredMonthly(
    inputs,
    annualRate,
    goal,
    yearsToSave
  );

  return {
    annualRate,
    results: {
      totalAccumulated,
      totalContributed,
      interestEarned: totalAccumulated - totalContributed,
      monthlyPension: monthlyPensionProjected,
      yearsToSave,
      goal,
      shortfall,
      calculationMode,
      requiredStartMonthly,
      dataAccumulated,
      labelsYear,
    },
  };
}

/**
 * Simulates delayed start projection.
 * @param {SimulationInputs} inputs
 * @param {SimulationResults} results
 * @param {number} annualRate
 * @param {number} delayYears
 * @returns {Array<number | null>}
 */
export function calculateDelayProjection(inputs, results, annualRate, delayYears) {
  const effectiveYears = results.yearsToSave - delayYears;
  const dataDelayed = [];

  for (let k = 0; k < delayYears; k++) {
    dataDelayed.push(null);
  }

  if (effectiveYears > 0) {
    let totalDelayed = 0;
    let currentContrib = inputs.monthlySavings;

    for (let year = 1; year <= effectiveYears; year++) {
      for (let month = 1; month <= 12; month++) {
        totalDelayed += currentContrib;
        totalDelayed *= 1 + annualRate / 12;
      }
      currentContrib *= 1 + inputs.annualIncrement;
      dataDelayed.push(totalDelayed);
    }
  }

  return dataDelayed;
}
