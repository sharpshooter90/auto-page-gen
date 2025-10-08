// Instruction content for different page types
import { InstructionContent } from "./types";

export const INSTRUCTIONS: Record<string, InstructionContent> = {
  cover: {
    title: "📚 Welcome to Your Design System",
    description:
      "This is your cover page. Use it to introduce your design system and provide an overview.",
    steps: [
      "Add your project title and description",
      "Include team information and contacts",
      "Add a table of contents or navigation",
      "Showcase key design principles",
    ],
  },

  designTokens: {
    title: "🎨 Design Tokens Setup",
    description:
      "Design tokens are the visual design atoms of your design system. They store values like colors, spacing, and typography.",
    steps: [
      "Create color tokens (primary, secondary, neutral palettes)",
      "Define spacing scale (4px, 8px, 16px, 24px, 32px...)",
      "Set up typography tokens (font families, sizes, weights)",
      "Add border radius and shadow tokens",
      "Use Figma variables for easy theme switching",
    ],
  },

  typography: {
    title: "🔤 Typography System",
    description:
      "Establish a clear typographic hierarchy for your design system.",
    steps: [
      "Define type scale (Heading 1-6, Body, Caption)",
      "Set font families (primary, secondary, monospace)",
      "Specify font weights (Regular, Medium, Bold)",
      "Define line heights and letter spacing",
      "Create text styles in Figma for reusability",
    ],
  },

  colors: {
    title: "🎨 Color Palette",
    description:
      "Build a comprehensive color system that works across all use cases.",
    steps: [
      "Create primary color with shades (50-900)",
      "Add secondary and accent colors",
      "Define neutral/gray scale",
      "Set semantic colors (success, warning, error, info)",
      "Ensure WCAG AA contrast ratios (4.5:1 minimum)",
    ],
  },

  layout: {
    title: "📐 Layout & Spacing",
    description: "Consistent spacing and layout systems create visual harmony.",
    steps: [
      "Define grid system (12-column for desktop, 4 for mobile)",
      "Set up spacing scale (use 8px base unit)",
      "Create container widths (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)",
      "Define breakpoints for responsive design",
      "Use Auto Layout in Figma for flexible components",
    ],
  },

  components: {
    title: "🔘 Components Library",
    description:
      "Build reusable components that form the foundation of your UI.",
    steps: [
      "Start with atomic components (buttons, inputs, icons)",
      "Create variants for different states (default, hover, active, disabled)",
      "Build molecule components (form fields, cards)",
      "Organize with consistent naming (Component/Variant/State)",
      "Use Auto Layout for responsive behavior",
    ],
  },

  patterns: {
    title: "📱 UI Patterns",
    description:
      "Common UI patterns and compositions for consistent user experiences.",
    steps: [
      "Navigation patterns (header, sidebar, tabs)",
      "Form patterns (login, signup, multi-step)",
      "Data display (tables, lists, cards)",
      "Feedback patterns (modals, toasts, alerts)",
      "Empty states and loading patterns",
    ],
  },

  accessibility: {
    title: "♿ Accessibility Guidelines",
    description:
      "Ensure your designs are inclusive and accessible to everyone.",
    steps: [
      "Maintain WCAG AA contrast ratios (4.5:1 for text)",
      "Provide focus indicators for keyboard navigation",
      "Include alt text for all images",
      "Ensure touch targets are at least 44x44px",
      "Test with screen readers and keyboard only",
    ],
  },

  documentation: {
    title: "📝 Documentation",
    description:
      "Document your design system for easy adoption and maintenance.",
    steps: [
      "Document component usage and props",
      "Include do's and don'ts examples",
      "Add code snippets for developers",
      "Create change log for updates",
      "Link to live examples and Storybook",
    ],
  },

  wireframes: {
    title: "📱 Wireframe Guidelines",
    description:
      "Create low-fidelity wireframes to explore structure and flow.",
    steps: [
      "Focus on layout and content hierarchy",
      "Use simple shapes and placeholders",
      "Annotate interactions and user flows",
      "Keep it grayscale (no colors yet)",
      "Test usability before adding visual design",
    ],
  },

  research: {
    title: "🔍 Research & Discovery",
    description: "Gather insights to inform your design decisions.",
    steps: [
      "Define research goals and questions",
      "Conduct user interviews and surveys",
      "Analyze competitor products",
      "Create user personas and journey maps",
      "Synthesize findings into actionable insights",
    ],
  },

  uiDesign: {
    title: "🎨 UI Design",
    description: "Create high-fidelity visual designs.",
    steps: [
      "Apply color system and typography",
      "Use design tokens for consistency",
      "Add visual hierarchy and white space",
      "Ensure responsive behavior across devices",
      "Prototype interactions and micro-animations",
    ],
  },

  userFlows: {
    title: "🔄 User Flows",
    description: "Map out user journeys and interaction flows.",
    steps: [
      "Identify user goals and entry points",
      "Map decision points and alternate paths",
      "Show happy paths and error states",
      "Use FigJam or flowchart tools",
      "Validate flows with stakeholders",
    ],
  },

  default: {
    title: "📄 Design Page",
    description: "Use this page to organize your design work.",
    steps: [
      "Add frames and components as needed",
      "Organize with sections and labels",
      "Use Auto Layout for responsive designs",
      "Keep designs consistent with your system",
      "Document important decisions and rationale",
    ],
  },
};

// Map page names to instruction keys
export function getInstructionKey(pageName: string): string {
  const lowerName = pageName.toLowerCase();

  if (lowerName.includes("cover")) return "cover";
  if (lowerName.includes("design token") || lowerName.includes("token"))
    return "designTokens";
  if (lowerName.includes("typography") || lowerName.includes("type"))
    return "typography";
  if (lowerName.includes("color")) return "colors";
  if (lowerName.includes("layout") || lowerName.includes("spacing"))
    return "layout";
  if (lowerName.includes("component")) return "components";
  if (lowerName.includes("pattern")) return "patterns";
  if (lowerName.includes("accessibility") || lowerName.includes("a11y"))
    return "accessibility";
  if (lowerName.includes("documentation") || lowerName.includes("doc"))
    return "documentation";
  if (lowerName.includes("wireframe")) return "wireframes";
  if (lowerName.includes("research")) return "research";
  if (lowerName.includes("ui design")) return "uiDesign";
  if (lowerName.includes("user flow")) return "userFlows";

  return "default";
}

// Get instructions for a specific page
export function getInstructionsForPage(pageName: string): InstructionContent {
  const key = getInstructionKey(pageName);
  const instructions = INSTRUCTIONS[key];

  // If using default template, customize the title
  if (key === "default") {
    return {
      ...instructions,
      title: `📄 ${pageName}`,
    };
  }

  return instructions;
}
