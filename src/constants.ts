// Plugin-wide constants and configuration

/**
 * UI Configuration
 */
export const UI_CONFIG = {
  WINDOW_WIDTH: 700,
  WINDOW_HEIGHT: 550,
} as const;

/**
 * Instruction Frame Configuration
 */
export const FRAME_CONFIG = {
  WIDTH: 400,
  HEIGHT: 600,
  POSITION_X: 50,
  POSITION_Y: 50,
  PADDING: 32,
  CORNER_RADIUS: 12,
  ITEM_SPACING: 16,
} as const;

/**
 * Color Palette
 */
export const COLORS = {
  FRAME_BACKGROUND: { r: 0.98, g: 0.98, b: 1 },
  TEXT_PRIMARY: { r: 0, g: 0, b: 0 },
  TEXT_SECONDARY: { r: 0.4, g: 0.4, b: 0.4 },
  TEXT_TERTIARY: { r: 0.2, g: 0.2, b: 0.2 },
  ACCENT_BLUE: { r: 0.09, g: 0.63, b: 0.98 },
  SHADOW: { r: 0, g: 0, b: 0, a: 0.1 },
} as const;

/**
 * Typography Configuration
 */
export const TYPOGRAPHY = {
  FONT_FAMILY: "Inter",
  TITLE: {
    SIZE: 24,
    STYLE: "Bold" as const,
  },
  DESCRIPTION: {
    SIZE: 14,
    STYLE: "Regular" as const,
  },
  STEP_NUMBER: {
    SIZE: 14,
    STYLE: "Bold" as const,
  },
  STEP_TEXT: {
    SIZE: 14,
    STYLE: "Regular" as const,
  },
} as const;

/**
 * Layout Configuration
 */
export const LAYOUT = {
  DESCRIPTION_WIDTH: 336,
  STEP_TEXT_WIDTH: 300,
  STEP_ITEM_SPACING: 12,
} as const;

/**
 * Shadow Effect Configuration
 */
export const SHADOW_EFFECT = {
  TYPE: "DROP_SHADOW" as const,
  OFFSET: { x: 0, y: 4 },
  RADIUS: 12,
  BLEND_MODE: "NORMAL" as const,
} as const;
