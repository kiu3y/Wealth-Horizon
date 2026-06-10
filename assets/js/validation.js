/**
 * Form validation logic.
 */

/**
 * Validates simulation inputs.
 * @param {import('./calculator.js').SimulationInputs} inputs
 * @returns {{ valid: boolean, message?: string }}
 */
export function validateInputs(inputs) {
  if (inputs.retireAge <= inputs.currentAge) {
    return {
      valid: false,
      message: 'La edad de retiro debe ser mayor a la edad actual.',
    };
  }

  return { valid: true };
}
