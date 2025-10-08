# 🎨 Plugin Layout Design

## Two-Column Layout Structure

The Auto Page Generator uses a modern two-column layout for an intuitive user experience:

```
┌─────────────────────────────────────────────────────────┐
│  🎨 Auto Page Generator                                  │ Header
├──────────────────┬──────────────────────────────────────┤
│                  │                                      │
│   TEMPLATES      │           PREVIEW                    │
│                  │                                      │
│  ┌────────────┐  │  ┌──────────────────────────────┐   │
│  │ 🎨 Design  │  │  │  🎨 Design System            │   │
│  │  System    │  │  │  Component library • 9 pages  │   │
│  │ Component  │  │  │                              │   │
│  │ library  9 │  │  │  ┌────────────────────────┐  │   │
│  └────────────┘  │  │  │  1  📚 Cover          │  │   │
│                  │  │  │  2  🎨 Design Tokens  │  │   │
│  ┌────────────┐  │  │  │  3  🔤 Typography     │  │   │
│  │ 🚀 Product │  │  │  │  4  🎨 Colors         │  │   │
│  │  Dev       │  │  │  │  5  📐 Layout         │  │   │
│  │ Feature-   │  │  │  │  6  🔘 Components     │  │   │
│  │ based   8  │  │  │  │  7  📱 Patterns       │  │   │
│  └────────────┘  │  │  │  8  ♿ Accessibility   │  │   │
│                  │  │  │  9  📝 Documentation   │  │   │
│  ┌────────────┐  │  │  └────────────────────────┘  │   │
│  │ 🔬 UX      │  │  └──────────────────────────────┘   │
│  │  Research  │  │                                      │
│  │ User       │  │                                      │
│  │ research 7 │  │                                      │
│  └────────────┘  │                                      │
│                  │                                      │
│  ... more ...    │                                      │
│                  │                                      │
├──────────────────┴──────────────────────────────────────┤
│  [ Cancel ]                    [ Create Pages ]         │ Footer
└─────────────────────────────────────────────────────────┘
```

## Layout Specifications

### Dimensions

- **Total Width:** 700px
- **Total Height:** 550px
- **Left Panel:** 280px wide
- **Right Panel:** Flexible (420px)

### Color Scheme (Light Theme)

- **Background:** `#ffffff` (White)
- **Panel Background:** `#fafafa` (Light Gray)
- **Border:** `#e0e0e0` (Gray)
- **Primary:** `#18a0fb` (Figma Blue)
- **Text Primary:** `#333` (Dark Gray)
- **Text Secondary:** `#666` (Medium Gray)

## Panel Structure

### Left Panel - Templates List

- **Purpose:** Display all available templates
- **Features:**
  - Scrollable list of templates
  - Each item shows:
    - Icon with gradient background
    - Template name
    - Description
    - Page count
  - Visual selection state
  - Hover effects

### Right Panel - Preview

- **Purpose:** Show detailed preview of selected template
- **Features:**
  - Template header with emoji and name
  - Description and page count
  - List of all pages that will be created
  - Each page item shows:
    - Numbered badge
    - Page name with emoji
  - Hover effects on page items
  - Empty state when no template selected

## Interaction Flow

```
1. Plugin Opens
   ↓
2. User sees template list on left
   ↓
3. User clicks a template
   ↓
4. Left panel: Template highlights
   Right panel: Shows preview of pages
   Footer: "Create Pages" button enables
   ↓
5. User clicks "Create Pages"
   ↓
6. Plugin creates all pages in Figma
   ↓
7. Success notification appears
   ↓
8. Plugin closes
```

## Visual States

### Template List Item States

1. **Default:** White background, gray border
2. **Hover:** Light blue background, blue border
3. **Selected:** Blue background, blue border

### Preview Page Item States

1. **Default:** White background, gray border
2. **Hover:** Blue border, slide right animation

### Button States

1. **Disabled:** Gray background, no cursor
2. **Enabled:** Blue background (primary) or gray (secondary)
3. **Hover:** Darker shade

## Responsive Behavior

The layout is fixed-width for consistency:

- Left panel: Always 280px
- Right panel: Fills remaining space
- Minimum recommended width: 700px
- Minimum recommended height: 550px

## Accessibility Features

- **Clear Visual Hierarchy:** Distinct panels and sections
- **Color Coding:** Templates have unique gradient backgrounds
- **Typography:** Consistent sizing and weights
- **Interactive Feedback:** All clickable elements have hover states
- **Keyboard Navigation:** Tab-friendly layout
- **Status Indicators:** Clear selected state

## Design Principles

1. **Clarity:** Clear separation of templates and preview
2. **Efficiency:** See template details at a glance
3. **Feedback:** Visual confirmation of selection
4. **Consistency:** Uniform styling throughout
5. **Modern:** Clean, contemporary design
