# Source Code Structure

This directory contains the modular source code for the Auto Page Generator plugin, organized following best practices for maintainability and scalability.

## 📁 File Structure

```
src/
├── types.ts              # TypeScript type definitions
├── instructionData.ts    # Instruction content and mapping logic
├── frameBuilder.ts       # Frame creation utilities
└── pageCreator.ts        # Page creation orchestration
```

## 📄 Module Descriptions

### `types.ts`

**Purpose:** Central type definitions for the plugin

**Exports:**

- `InstructionContent` - Structure for instruction data (title, description, steps)
- `FrameConfig` - Configuration for instruction frame styling
- `TextConfig` - Typography configuration

**Why:** Centralized types ensure consistency and provide IntelliSense support across all modules.

---

### `instructionData.ts`

**Purpose:** Manages all instruction content and page name mapping

**Key Components:**

- `INSTRUCTIONS` - Object containing all instruction templates
- `getInstructionKey()` - Maps page names to instruction keys
- `getInstructionsForPage()` - Retrieves appropriate instructions for a page

**Structure:**

```typescript
INSTRUCTIONS = {
  cover: { title, description, steps },
  designTokens: { title, description, steps },
  typography: { ... },
  // ... more templates
}
```

**Why:** Separates content from logic, making it easy to:

- Add new instruction templates
- Update existing content
- Translate to other languages
- Maintain content consistency

---

### `frameBuilder.ts`

**Purpose:** Handles all frame and text node creation

**Key Functions:**

- `createInstructionFrame()` - Main function to build complete instruction frame
- `createTextNode()` - Helper for creating styled text nodes
- `createTitleSection()` - Creates title text
- `createDescriptionSection()` - Creates description text
- `createStepItem()` - Creates individual step items
- `applyFrameStyling()` - Applies consistent frame styling
- `loadRequiredFonts()` - Loads Inter font family

**Configuration:**

```typescript
DEFAULT_FRAME_CONFIG = {
  width: 400,
  height: 600,
  x: 50,
  y: 50,
  padding: 32,
  backgroundColor: { r: 0.98, g: 0.98, b: 1 },
  cornerRadius: 12,
};
```

**Why:** Encapsulates all UI creation logic in one place:

- Easy to modify frame styling
- Consistent visual appearance
- Reusable text creation utilities
- Centralized font management

---

### `pageCreator.ts`

**Purpose:** Orchestrates the page creation process

**Key Functions:**

- `createPageWithInstructions()` - Creates a single page with instruction frame
- `createPages()` - Creates multiple pages (handles async operations)

**Process Flow:**

```
1. Load required fonts
2. For each page name:
   - Create page node
   - Create instruction frame
   - Append frame to page
3. Return created pages
```

**Why:** Separates orchestration from implementation:

- Clean async/await handling
- Sequential page creation
- Error boundary for font loading
- Single responsibility principle

---

## 🔄 Data Flow

```
User Input (page names)
        ↓
pageCreator.createPages()
        ↓
    Load fonts
        ↓
pageCreator.createPageWithInstructions()
        ↓
frameBuilder.createInstructionFrame()
        ↓
instructionData.getInstructionsForPage()
        ↓
frameBuilder helpers (create text nodes, steps)
        ↓
Return completed page
```

## 🎯 Design Principles

### 1. **Separation of Concerns**

- Data (instructionData) ≠ Logic (frameBuilder) ≠ Orchestration (pageCreator)
- Each module has a single, well-defined responsibility

### 2. **Modularity**

- Small, focused functions
- Easy to test in isolation
- Simple to extend or modify

### 3. **Type Safety**

- Strong TypeScript typing throughout
- Interfaces for all data structures
- IntelliSense support for better DX

### 4. **Maintainability**

- Clear naming conventions
- Consistent code organization
- Well-documented functions

### 5. **Scalability**

- Easy to add new instruction templates
- Simple to modify frame styling
- Extensible for future features

## 🔧 Adding New Features

### Adding a New Instruction Template

1. **Add to `instructionData.ts`:**

```typescript
INSTRUCTIONS = {
  // ... existing templates
  newTemplate: {
    title: "🎨 New Template",
    description: "Description here",
    steps: ["Step 1", "Step 2", "Step 3"],
  },
};
```

2. **Add mapping logic:**

```typescript
function getInstructionKey(pageName: string): string {
  const lowerName = pageName.toLowerCase();

  // ... existing mappings
  if (lowerName.includes("new keyword")) return "newTemplate";

  return "default";
}
```

### Modifying Frame Styling

1. **Update `frameBuilder.ts`:**

```typescript
const DEFAULT_FRAME_CONFIG: FrameConfig = {
  width: 500, // Change dimensions
  backgroundColor: { r: 1, g: 1, b: 1 }, // Change colors
  // ... other properties
};
```

### Adding Custom Text Styles

1. **Add to `TEXT_CONFIGS` in `frameBuilder.ts`:**

```typescript
const TEXT_CONFIGS = {
  // ... existing configs
  customStyle: {
    fontSize: 16,
    fontFamily: "Inter",
    fontStyle: "Medium",
    color: { r: 0.5, g: 0.5, b: 0.5 },
  },
};
```

## 📊 Dependencies

### Internal Dependencies

```
code.ts
  └── pageCreator.ts
        ├── frameBuilder.ts
        │     ├── instructionData.ts
        │     └── types.ts
        └── types.ts
```

### External Dependencies

- Figma Plugin API
- TypeScript

## 🧪 Testing Considerations

Each module can be tested independently:

- **types.ts** - Type checking (compile-time)
- **instructionData.ts** - Unit test instruction mapping logic
- **frameBuilder.ts** - Mock Figma API, test frame creation
- **pageCreator.ts** - Integration tests for full flow

## 📚 Best Practices

1. **Always export types** from `types.ts` for reuse
2. **Keep instruction content in `instructionData.ts`** - never hardcode in builders
3. **Use helper functions** in `frameBuilder.ts` for reusable components
4. **Handle async operations** properly in `pageCreator.ts`
5. **Document new functions** with JSDoc comments

## 🔗 Related Files

- `../code.ts` - Main plugin entry point
- `../tsconfig.json` - TypeScript configuration
- `../ui.html` - Plugin UI
