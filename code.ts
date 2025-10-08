// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// Show the plugin UI
figma.showUI(__html__, { width: 700, height: 550 });

// Handle messages from the UI
figma.ui.onmessage = (msg) => {
  if (msg.type === "create-pages") {
    const pageNames: string[] = msg.pageNames;

    // Create pages based on the input
    const createdPages: PageNode[] = [];

    for (const pageName of pageNames) {
      const page = figma.createPage();
      page.name = pageName;
      createdPages.push(page);
    }

    // Notify the user
    figma.notify(`Successfully created ${createdPages.length} page(s)!`);

    // Close the plugin
    figma.closePlugin();
  } else if (msg.type === "cancel") {
    figma.closePlugin();
  }
};
