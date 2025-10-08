// Type definitions for the plugin

export interface InstructionContent {
  title: string;
  description: string;
  steps: string[];
}

export interface FrameConfig {
  width: number;
  height: number;
  x: number;
  y: number;
  padding: number;
  backgroundColor: RGB;
  cornerRadius: number;
}

export interface TextConfig {
  fontSize: number;
  fontFamily: string;
  fontStyle: string;
  color: RGB;
}
