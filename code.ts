// Main plugin entry point
// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

import { createPages } from "./src/pageCreator";
import { UI_CONFIG } from "./src/constants";

// Show the plugin UI
figma.showUI(__html__, {
  width: UI_CONFIG.WINDOW_WIDTH,
  height: UI_CONFIG.WINDOW_HEIGHT,
});

// Handle messages from the UI
figma.ui.onmessage = async (msg) => {
  try {
    if (msg.type === "create-pages") {
      const pageNames: string[] = msg.pageNames;

      // Create all pages with instructions
      const createdPages = await createPages(pageNames);

      // Notify the user
      figma.notify(
        `✅ Successfully created ${createdPages.length} page(s) with instructions!`
      );

      // Close the plugin
      figma.closePlugin();
    } else if (msg.type === "cancel") {
      figma.closePlugin();
    }
  } catch (error) {
    // Error handling
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    figma.notify(`❌ Error: ${errorMessage}`, { error: true });
    console.error("Plugin error:", error);
  }
};
