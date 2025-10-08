// Page creation utilities
import { createInstructionFrame, loadRequiredFonts } from "./frameBuilder";

/**
 * Create a single page with instruction frame
 */
export function createPageWithInstructions(pageName: string): PageNode {
  const page = figma.createPage();
  page.name = pageName;

  // Add instruction frame to the page
  const instructionFrame = createInstructionFrame(pageName);
  page.appendChild(instructionFrame);

  return page;
}

/**
 * Create multiple pages from a list of page names
 */
export async function createPages(pageNames: string[]): Promise<PageNode[]> {
  // Load required fonts first
  await loadRequiredFonts();

  // Create all pages with instructions
  const createdPages: PageNode[] = [];

  for (const pageName of pageNames) {
    const page = createPageWithInstructions(pageName);
    createdPages.push(page);
  }

  return createdPages;
}
