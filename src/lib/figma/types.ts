export interface FigmaFile {
  name: string;
  lastModified: string;
  thumbnailUrl: string;
  version: string;
  document: FigmaNode;
}

export interface FigmaNode {
  id: string;
  name: string;
  type: string;
  children?: FigmaNode[];
}

export interface FigmaImage {
  err: string | null;
  images: Record<string, string>;
}

export interface FigmaImageOptions {
  ids: string[];
  scale?: number;
  format?: 'jpg' | 'png' | 'svg' | 'pdf';
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  figma_node_id: string | null;
  image_url: string;
  url: string | null;
  last_synced: string;
  created_at: string;
}

export interface FigmaFrame {
  id: string;
  name: string;
  imageUrl: string;
}
