/**
 * View navigation and avatar selection.
 */

/**
 * Switches between application views.
 * @param {string} viewId - 'splash' | 'form' | 'results'
 */
export function navigateTo(viewId) {
  document.querySelectorAll('.view-section').forEach((el) => {
    el.classList.remove('active');
    el.classList.add('hidden');

    if (el.id === 'view-' + viewId) {
      el.classList.remove('hidden');
      setTimeout(() => el.classList.add('active'), 10);

      if (viewId === 'splash') {
        window.scrollTo(0, 0);
      }
    }
  });
}

/**
 * Selects a user avatar option.
 * @param {number} id - Avatar id (1-3)
 */
export function selectAvatar(id) {
  document.querySelectorAll('.avatar-option').forEach((el) => {
    el.classList.remove('selected');
    el.setAttribute('aria-checked', 'false');
  });
  const selected = document.getElementById('av-' + id);
  selected.classList.add('selected');
  selected.setAttribute('aria-checked', 'true');
  document.getElementById('selectedAvatar').value = id;
}
