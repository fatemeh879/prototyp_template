/**
 * UI-related constants for toast notifications, durations, and other UI configurations
 */

// Toast duration constants
export const TOAST_DURATION = {
  DEFAULT: 5000,
  ERROR: 8000,
} as const;

// Toast position and behavior constants
export const TOAST_CONFIG = {
  MAX_TOASTS: 5,
  PAUSE_ON_HOVER: true,
  CLOSE_ON_CLICK: false,
  SHOW_PROGRESS_BAR: false,
  NEWEST_ON_TOP: true,
  PREVENT_DUPLICATES: false,
} as const;
