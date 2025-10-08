# Auto Page Generator - Figma Plugin

A powerful Figma plugin that helps you quickly create organized page structures using industry-standard templates or custom configurations.

## ✨ Features

### 📚 **Professional Templates**

Choose from 7 industry-standard templates based on best practices from leading design teams:

1. **🎨 Design System** - Component library structure

   - Cover, Design Tokens, Typography, Colors, Layout & Spacing, Components, Patterns, Accessibility, Documentation

2. **🚀 Product Dev** - Feature-based workflow

   - Overview, Research & Discovery, Ideation, Wireframes, UI Design, User Flows, Handoff, Archive

3. **🔬 UX Research** - User research template

   - Executive Summary, Research Goals, User Personas, Journey Maps, Interview Notes, Data & Insights, Recommendations

4. **📢 Marketing** - Brand & marketing assets

   - Brand Guidelines, Social Media, Email Templates, Web Banners, Print Materials, Campaign Assets

5. **📱 Mobile App** - iOS & Android structure

   - iOS Screens, Android Screens, Interactions, Components, Layouts, Notifications, Settings

6. **💻 Web App** - Responsive web design

   - Desktop, Mobile, Tablet, Components, User Flows, Forms, Error States

7. **⚡ Agile/Sprint** - Sprint-based workflow
   - Sprint Planning, In Progress, Completed, Backlog, Retrospective, Archive

### 🎨 **Two-Column Layout**

- Left panel with scrollable template list
- Right panel with live page preview
- Beautiful gradient icons for each template
- Real-time preview of all pages to be created
- Visual feedback on selection

### ⚡ **Instant Page Creation**

- Select a template and create pages instantly
- Preview exactly what will be created
- All pages created with one click

### 🔄 **Professional Templates**

- Based on industry best practices
- Curated from leading design teams
- Covers all common design workflows

## 🚀 Getting Started

### Installation

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Build the Plugin**

   ```bash
   npm run build
   ```

3. **Load in Figma**
   - Open Figma Desktop App
   - Go to **Plugins → Development → Import plugin from manifest**
   - Select the `manifest.json` file from this directory
   - Run the plugin!

### Development

**Build for Production:**

```bash
npm run build
```

This bundles all TypeScript modules into a single `code.js` file using esbuild.

**Watch Mode** (Auto-rebuild on changes):

```bash
npm run watch
```

**Type Checking:**

```bash
npm run typecheck
```

**Lint Code:**

```bash
npm run lint
```

**How It Works:**

- TypeScript modules in `src/` are bundled by esbuild
- Output is IIFE format compatible with Figma
- All dependencies are bundled into single `code.js`

## 📖 How to Use

### Two-Column Interface

The plugin features an intuitive two-column layout:

- **Left Panel:** Browse and select from professional templates
- **Right Panel:** Preview pages that will be created

### Steps to Create Pages

1. **Run the plugin** in your Figma file
2. **Browse templates** in the left panel
3. **Click a template** to see the page preview on the right
4. **Review the pages** in the preview panel
5. **Click "Create Pages"** to generate all pages at once

The plugin will instantly create all pages with the template structure!

## 🛠️ Tech Stack

- **TypeScript** - Type-safe plugin development
- **esbuild** - Fast bundler for production builds
- **Figma Plugin API** - Core plugin functionality
- **HTML/CSS/JavaScript** - Modern UI with gradient designs
- **ESLint** - Code quality and consistency

## 📝 Best Practices Implemented

This plugin follows naming conventions from:

- Material Design guidelines
- Airbnb design system practices
- IBM Carbon design system
- Industry-standard UX workflows
- Agile/Sprint methodologies

## 🔧 Development Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Figma Desktop App

### Project Structure

```
auto-page-gen/
├── src/                    # Source modules
│   ├── types.ts           # Type definitions
│   ├── constants.ts       # Configuration constants
│   ├── instructionData.ts # Instruction templates
│   ├── frameBuilder.ts    # Frame creation utilities
│   ├── pageCreator.ts     # Page orchestration
│   └── README.md          # Source documentation
├── code.ts                # Main plugin entry point
├── code.js                # Compiled JavaScript
├── ui.html                # Plugin UI
├── manifest.json          # Plugin configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── ARCHITECTURE.md        # Architecture documentation
└── TEMPLATES.md           # Template guide
```

## 🏗️ Architecture

The plugin follows a **modular architecture** with clear separation of concerns:

- **📄 types.ts** - TypeScript type definitions
- **⚙️ constants.ts** - Configuration and styling constants
- **📚 instructionData.ts** - Instruction content and mapping logic
- **🎨 frameBuilder.ts** - Frame and text node creation utilities
- **📝 pageCreator.ts** - Page creation orchestration

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed documentation.

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📚 Resources

- [Figma Plugin API Documentation](https://www.figma.com/plugin-docs/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Figma Best Practices](https://www.figma.com/best-practices/)
