/**
 * Centralized Overlay Layer System
 *
 * Strict z-index hierarchy:
 * - BASE CONTENT: 0
 * - CARDS / GLASS ELEMENTS: 10
 * - STICKY / HEADER ELEMENTS: 100
 * - NORMAL DROPDOWNS: 1000
 * - MODALS / PANELS: 10000
 * - ACTIVE / TOPMOST PANEL: 99999
 */

export const LAYERS = {
  BASE: 0,
  CARDS: 10,
  STICKY_HEADER: 100,
  NORMAL_DROPDOWNS: 1000,
  MODALS_PANELS: 10000,
  ACTIVE_TOPMOST: 99999,
} as const;

let highestZIndex = 99999;

/**
 * Whenever a panel or dropdown opens or is clicked, this ensures
 * it receives a z-index at least equal to ACTIVE_TOPMOST (99999) or higher.
 */
export function getNextTopmostZIndex(): number {
  highestZIndex += 1;
  return highestZIndex;
}

export function resetTopmostZIndex(): void {
  highestZIndex = 99999;
}
