/**
 * LocalStorage persistence for form inputs.
 */

import { FORM_FIELD_IDS, STORAGE_KEY } from './config.js';

/**
 * Saves current form values to localStorage.
 */
export function saveFormToStorage() {
  try {
    const data = {
      avatar: document.getElementById('selectedAvatar').value,
      riskProfile: document.getElementById('riskProfile').value,
    };

    FORM_FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        data[id] = el.value;
      }
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage unavailable or quota exceeded — fail silently
  }
}

/**
 * Restores form values from localStorage if available.
 */
export function loadFormFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const data = JSON.parse(raw);

    FORM_FIELD_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && data[id] !== undefined && data[id] !== '') {
        el.value = data[id];
      }
    });

    if (data.riskProfile) {
      document.getElementById('riskProfile').value = data.riskProfile;
    }

    if (data.avatar) {
      return parseInt(data.avatar, 10);
    }
  } catch {
    // Invalid stored data — ignore
  }

  return null;
}

/**
 * Clears persisted form data.
 */
export function clearStoredForm() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Fail silently
  }
}
