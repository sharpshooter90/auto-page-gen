# 🏗️ Plugin Architecture

## Overview

The Auto Page Generator plugin follows a modular, well-structured architecture with clear separation of concerns. This document outlines the architectural decisions and code organization.

## 📐 Architecture Principles

### 1. **Separation of Concerns**

- Each module has a single, well-defined responsibility
- Data, logic, and presentation are separated
- Configuration is centralized and reusable

### 2. **Modularity**

- Small, focused modules that can be tested independently
- Clear interfaces between modules
- Easy to extend and maintain

### 3. **Type Safety**

- Strong TypeScript typing throughout
- Shared type definitions in a central location
- IntelliSense support for better developer experience

### 4. **Maintainability**

- Consistent naming conventions
- Well-documented code
- Constants extracted for easy configuration

## 📁 Project Structure

```
auto-page-gen/
├── src/                      # Source modules
│   ├── types.ts             # TypeScript type definitions
│   ├── constants.ts         # Configuration constants
│   ├── instructionData.ts   # Instruction content and mapping
│   ├── frameBuilder.ts      # Frame creation utilities
│   ├── pageCreator.ts       # Page orchestration
│   └── README.md            # Source documentation
├── code.ts                  # Main plugin entry point
├── ui.html                  # Plugin UI
├── manifest.json            # Plugin configuration
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## 🔄 Module Dependencies

```
code.ts (Entry Point)
  │
  ├── constants.ts (UI_CONFIG)
  │
  └── pageCreator.ts
        │
        ├── types.ts
        │
        └── frameBuilder.ts
              │
              ├── types.ts
              ├── constants.ts
              └── instructionData.ts
                    │
                    └── types.ts
```

## 📦 Module Descriptions

### `code.ts` - Main Entry Point

**Responsibility:** Plugin initialization and message handling

**Key Features:**

- Shows plugin UI
- Handles user messages
- Error handling and notifications
- Minimal logic - delegates to modules

**Imports:**

- `pageCreator.createPages()`
- `constants.UI_CONFIG`

---

### `src/types.ts` - Type Definitions

**Responsibility:** Central type definitions

**Exports:**

```typescript
InstructionContent; // Instruction data structure
FrameConfig; // Frame configuration
TextConfig; // Typography configuration
```

**Usage:** Imported by all modules for type safety

---

### `src/constants.ts` - Configuration

**Responsibility:** Centralized configuration values

**Exports:**

```typescript
UI_CONFIG; // Window dimensions
FRAME_CONFIG; // Frame sizing and spacing
COLORS; // Color palette
TYPOGRAPHY; // Font configurations
LAYOUT; // Layout dimensions
SHADOW_EFFECT; // Shadow properties
```

**Benefits:**

- Single source of truth for configuration
- Easy to modify styling
- Type-safe constants (`as const`)
- No magic numbers in code

---

### `src/instructionData.ts` - Content Management

**Responsibility:** Instruction content and page mapping

**Key Components:**

```typescript
INSTRUCTIONS; // All instruction templates
getInstructionKey(); // Page name → template mapping
getInstructionsForPage(); // Retrieve instructions
```

**Templates:**

- cover, designTokens, typography, colors
- layout, components, patterns
- accessibility, documentation
- wireframes, research, uiDesign, userFlows
- default (fallback)

**Mapping Logic:**

- Case-insensitive keyword matching
- Flexible page name recognition
- Customizable for default template

---

### `src/frameBuilder.ts` - Frame Creation

**Responsibility:** Build UI frames and text nodes

**Key Functions:**

```typescript
createInstructionFrame(); // Main frame builder
createTextNode(); // Text node factory
createTitleSection(); // Title component
createDescriptionSection(); // Description component
createStepItem(); // Step list item
applyFrameStyling(); // Frame styling
loadRequiredFonts(); // Font loading
```

**Design:**

- Uses builder pattern for frame construction
- Leverages constants for consistent styling
- Auto Layout for responsive frames
- Configurable frame properties

---

### `src/pageCreator.ts` - Orchestration

**Responsibility:** Coordinate page creation process

**Key Functions:**

```typescript
createPageWithInstructions(); // Single page creation
createPages(); // Batch page creation
```

**Flow:**

1. Load required fonts (async)
2. Create each page sequentially
3. Add instruction frame to page
4. Return created pages

**Error Handling:**

- Async/await for font loading
- Proper error propagation

---

## 🔄 Data Flow

### Page Creation Flow

```
User selects template
        ↓
UI sends message with page names
        ↓
code.ts receives message
        ↓
pageCreator.createPages(pageNames)
        ↓
Load fonts (Inter Regular & Bold)
        ↓
For each page name:
        ↓
    pageCreator.createPageWithInstructions()
        ↓
    Create Figma page node
        ↓
    frameBuilder.createInstructionFrame()
        ↓
    instructionData.getInstructionsForPage()
        ↓
    Build frame structure:
        - Create container frame
        - Apply styling (constants)
        - Add title text
        - Add description text
        - Add step items
        ↓
    Append frame to page
        ↓
    Return page
        ↓
Return all created pages
        ↓
Show success notification
        ↓
Close plugin
```

## 🎨 Styling Architecture

### Color System

```typescript
COLORS = {
  FRAME_BACKGROUND: Light blue
  TEXT_PRIMARY:     Black
  TEXT_SECONDARY:   Gray (40%)
  TEXT_TERTIARY:    Dark Gray (20%)
  ACCENT_BLUE:      Figma Blue
  SHADOW:           Black (10% opacity)
}
```

### Typography Scale

```typescript
TYPOGRAPHY = {
  TITLE:       24px Bold
  DESCRIPTION: 14px Regular
  STEP_NUMBER: 14px Bold
  STEP_TEXT:   14px Regular
}
```

### Layout System

```typescript
FRAME_CONFIG = {
  WIDTH:  400px
  HEIGHT: 600px
  POSITION: (50, 50)
  PADDING: 32px
  CORNER_RADIUS: 12px
  ITEM_SPACING: 16px
}
```

## 🧪 Testing Strategy

### Unit Testing

- **types.ts**: Compile-time type checking
- **constants.ts**: Value validation tests
- **instructionData.ts**: Mapping logic tests
- **frameBuilder.ts**: Mock Figma API, test frame creation
- **pageCreator.ts**: Integration tests

### Testing Approach

```typescript
// Example: instructionData.ts
test("maps cover page correctly", () => {
  expect(getInstructionKey("📚 Cover")).toBe("cover");
  expect(getInstructionKey("COVER PAGE")).toBe("cover");
});

// Example: frameBuilder.ts (with mocked Figma API)
test("creates frame with correct styling", () => {
  const frame = createInstructionFrame("Test Page");
  expect(frame.name).toBe("📖 Instructions");
  expect(frame.width).toBe(400);
  expect(frame.cornerRadius).toBe(12);
});
```

## 🔧 Extending the Plugin

### Adding New Instruction Template

1. **Add to `constants.ts` (optional)**

```typescript
// If you need new colors or typography
COLORS = {
  // ... existing
  NEW_COLOR: { r: 0.5, g: 0.5, b: 0.5 },
};
```

2. **Add to `instructionData.ts`**

```typescript
INSTRUCTIONS = {
  // ... existing
  newTemplate: {
    title: "🎯 New Template",
    description: "Template description",
    steps: ["Step 1", "Step 2", "Step 3"],
  },
};

// Add mapping
function getInstructionKey(pageName: string): string {
  // ... existing mappings
  if (lowerName.includes("new keyword")) return "newTemplate";
  return "default";
}
```

3. **Update UI** (if adding to template list in `ui.html`)

### Modifying Frame Styling

**Update `constants.ts`:**

```typescript
export const FRAME_CONFIG = {
  WIDTH: 500, // Change dimensions
  HEIGHT: 700, // Change dimensions
  PADDING: 40, // More padding
  CORNER_RADIUS: 16, // Rounder corners
  // ...
};
```

All frames will automatically use new values!

### Adding Custom Text Style

1. **Add to `constants.ts`:**

```typescript
TYPOGRAPHY = {
  // ... existing
  CUSTOM_STYLE: {
    SIZE: 18,
    STYLE: "Medium" as const,
  },
};
```

2. **Use in `frameBuilder.ts`:**

```typescript
const TEXT_CONFIGS = {
  // ... existing
  custom: {
    fontSize: TYPOGRAPHY.CUSTOM_STYLE.SIZE,
    fontFamily: TYPOGRAPHY.FONT_FAMILY,
    fontStyle: TYPOGRAPHY.CUSTOM_STYLE.STYLE,
    color: COLORS.TEXT_PRIMARY,
  },
};
```

## 📊 Performance Considerations

### Font Loading

- Fonts loaded once at the beginning
- Parallel loading using `Promise.all()`
- Cached by Figma after first load

### Frame Creation

- Sequential page creation (required by Figma API)
- Efficient DOM manipulation
- Auto Layout for better performance

### Memory Management

- Clean separation prevents memory leaks
- Proper async/await handling
- Frames created and immediately appended

## 🔒 Error Handling

### Centralized Error Handling

```typescript
// In code.ts
try {
  const createdPages = await createPages(pageNames);
  // Success notification
} catch (error) {
  const errorMessage =
    error instanceof Error ? error.message : "An unknown error occurred";
  figma.notify(`❌ Error: ${errorMessage}`, { error: true });
  console.error("Plugin error:", error);
}
```

### Error Propagation

- Errors bubble up from modules to main entry
- User-friendly error messages
- Console logging for debugging

## 📚 Best Practices

1. **Always use constants** - Never hardcode values
2. **Type everything** - Leverage TypeScript
3. **Keep functions small** - Single responsibility
4. **Document public APIs** - JSDoc comments
5. **Use descriptive names** - Self-documenting code
6. **Handle errors gracefully** - User-friendly messages
7. **Test in isolation** - Mock dependencies
8. **Keep main file clean** - Delegate to modules

## 🚀 Future Enhancements

### Potential Additions

- [ ] Custom template creation UI
- [ ] Template import/export
- [ ] Multi-language support
- [ ] Theme customization
- [ ] Frame layout variations
- [ ] Instruction preview in UI
- [ ] Batch page deletion
- [ ] Template categories

### Scalability

The current architecture supports:

- Easy addition of new templates
- Style theme variants
- Different frame layouts
- Extended functionality without breaking existing code

---

**Last Updated:** October 2025  
**Architecture Version:** 2.0  
**Plugin Version:** 1.0.0
