export enum AgentType {
  STORYBOARDER = 'Storyboarder',
  OPTIMIZER = 'Optimizer',
  VISUALIZER = 'Visualizer',
  COPYWRITER = 'Copywriter'
}

export interface FileItem {
  id: string;
  name: string;
  type: 'image' | 'doc' | 'video';
  previewUrl?: string;
}

export interface ProjectState {
  projectName: string;
  selectedAgent: AgentType;
  generatedImages: string[];
  currentPrompt: string;
  isLoading: boolean;
}

export interface CanvasElement {
  id: string;
  type: 'image' | 'text';
  content: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  selected?: boolean;
}