// Frame building utilities
import { InstructionContent, FrameConfig } from "./types";
import { getInstructionsForPage } from "./instructionData";
import {
  FRAME_CONFIG,
  COLORS,
  TYPOGRAPHY,
  LAYOUT,
  SHADOW_EFFECT,
} from "./constants";

// Default frame configuration
const DEFAULT_FRAME_CONFIG: FrameConfig = {
  width: FRAME_CONFIG.WIDTH,
  height: FRAME_CONFIG.HEIGHT,
  x: FRAME_CONFIG.POSITION_X,
  y: FRAME_CONFIG.POSITION_Y,
  padding: FRAME_CONFIG.PADDING,
  backgroundColor: COLORS.FRAME_BACKGROUND,
  cornerRadius: FRAME_CONFIG.CORNER_RADIUS,
};

// Text configurations
const TEXT_CONFIGS = {
  title: {
    fontSize: TYPOGRAPHY.TITLE.SIZE,
    fontFamily: TYPOGRAPHY.FONT_FAMILY,
    fontStyle: TYPOGRAPHY.TITLE.STYLE,
    color: COLORS.TEXT_PRIMARY,
  },
  description: {
    fontSize: TYPOGRAPHY.DESCRIPTION.SIZE,
    fontFamily: TYPOGRAPHY.FONT_FAMILY,
    fontStyle: TYPOGRAPHY.DESCRIPTION.STYLE,
    color: COLORS.TEXT_SECONDARY,
  },
  stepNumber: {
    fontSize: TYPOGRAPHY.STEP_NUMBER.SIZE,
    fontFamily: TYPOGRAPHY.FONT_FAMILY,
    fontStyle: TYPOGRAPHY.STEP_NUMBER.STYLE,
    color: COLORS.ACCENT_BLUE,
  },
  stepText: {
    fontSize: TYPOGRAPHY.STEP_TEXT.SIZE,
    fontFamily: TYPOGRAPHY.FONT_FAMILY,
    fontStyle: TYPOGRAPHY.STEP_TEXT.STYLE,
    color: COLORS.TEXT_TERTIARY,
  },
};

/**
 * Create a text node with specified configuration
 */
function createTextNode(
  text: string,
  config: {
    fontSize: number;
    fontFamily: string;
    fontStyle: string;
    color: RGB;
  }
): TextNode {
  const textNode = figma.createText();
  textNode.characters = text;
  textNode.fontSize = config.fontSize;
  textNode.fontName = {
    family: config.fontFamily,
    style: config.fontStyle as any,
  };
  textNode.fills = [{ type: "SOLID", color: config.color }];
  return textNode;
}

/**
 * Create the title section
 */
function createTitleSection(title: string): TextNode {
  const titleNode = createTextNode(title, TEXT_CONFIGS.title);
  titleNode.name = "Title";
  return titleNode;
}

/**
 * Create the description section
 */
function createDescriptionSection(description: string): TextNode {
  const descNode = createTextNode(description, TEXT_CONFIGS.description);
  descNode.name = "Description";
  descNode.resize(LAYOUT.DESCRIPTION_WIDTH, descNode.height);
  descNode.textAutoResize = "HEIGHT";
  return descNode;
}

/**
 * Create a single step item
 */
function createStepItem(step: string, index: number): FrameNode {
  const stepFrame = figma.createFrame();
  stepFrame.name = `Step ${index + 1}`;
  stepFrame.layoutMode = "HORIZONTAL";
  stepFrame.itemSpacing = LAYOUT.STEP_ITEM_SPACING;
  stepFrame.primaryAxisSizingMode = "AUTO";
  stepFrame.fills = [];

  // Step number
  const number = createTextNode(`${index + 1}.`, TEXT_CONFIGS.stepNumber);
  stepFrame.appendChild(number);

  // Step text
  const text = createTextNode(step, TEXT_CONFIGS.stepText);
  text.resize(LAYOUT.STEP_TEXT_WIDTH, text.height);
  text.textAutoResize = "HEIGHT";
  stepFrame.appendChild(text);

  return stepFrame;
}

/**
 * Apply frame styling
 */
function applyFrameStyling(frame: FrameNode, config: FrameConfig): void {
  frame.fills = [{ type: "SOLID", color: config.backgroundColor }];
  frame.cornerRadius = config.cornerRadius;
  frame.effects = [
    {
      type: SHADOW_EFFECT.TYPE,
      color: COLORS.SHADOW,
      offset: SHADOW_EFFECT.OFFSET,
      radius: SHADOW_EFFECT.RADIUS,
      visible: true,
      blendMode: SHADOW_EFFECT.BLEND_MODE,
    },
  ];
  frame.paddingTop = config.padding;
  frame.paddingRight = config.padding;
  frame.paddingBottom = config.padding;
  frame.paddingLeft = config.padding;
  frame.layoutMode = "VERTICAL";
  frame.itemSpacing = FRAME_CONFIG.ITEM_SPACING;
  frame.primaryAxisSizingMode = "AUTO";
}

/**
 * Create an instruction frame for a given page
 */
export function createInstructionFrame(
  pageName: string,
  config: FrameConfig = DEFAULT_FRAME_CONFIG
): FrameNode {
  const frame = figma.createFrame();
  frame.name = "📖 Instructions";
  frame.resize(config.width, config.height);
  frame.x = config.x;
  frame.y = config.y;

  // Apply styling
  applyFrameStyling(frame, config);

  // Get instructions content
  const instructions = getInstructionsForPage(pageName);

  // Create and add title
  const titleNode = createTitleSection(instructions.title);
  frame.appendChild(titleNode);

  // Create and add description
  const descNode = createDescriptionSection(instructions.description);
  frame.appendChild(descNode);

  // Create and add steps
  instructions.steps.forEach((step, index) => {
    const stepItem = createStepItem(step, index);
    frame.appendChild(stepItem);
  });

  return frame;
}

/**
 * Load required fonts for text rendering
 */
export async function loadRequiredFonts(): Promise<void> {
  await Promise.all([
    figma.loadFontAsync({ family: "Inter", style: "Regular" }),
    figma.loadFontAsync({ family: "Inter", style: "Bold" }),
  ]);
}
