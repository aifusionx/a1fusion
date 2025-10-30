import type { FigmaFile, FigmaImage, FigmaImageOptions, FigmaFrame } from './types';

const FIGMA_API_BASE = 'https://api.figma.com/v1';

export class FigmaAPIError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'FigmaAPIError';
  }
}

export async function fetchFigmaFile(fileKey: string, accessToken: string): Promise<FigmaFile> {
  const url = `${FIGMA_API_BASE}/files/${fileKey}`;

  try {
    const response = await fetch(url, {
      headers: {
        'X-Figma-Token': accessToken,
      },
    });

    if (!response.ok) {
      throw new FigmaAPIError(
        `Failed to fetch Figma file: ${response.statusText}`,
        response.status
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof FigmaAPIError) {
      throw error;
    }
    throw new FigmaAPIError('Network error while fetching Figma file');
  }
}

export async function fetchFigmaImages(
  fileKey: string,
  accessToken: string,
  options: FigmaImageOptions
): Promise<FigmaImage> {
  const { ids, scale = 2, format = 'png' } = options;
  const idsParam = ids.join(',');
  const url = `${FIGMA_API_BASE}/images/${fileKey}?ids=${idsParam}&scale=${scale}&format=${format}`;

  try {
    const response = await fetch(url, {
      headers: {
        'X-Figma-Token': accessToken,
      },
    });

    if (!response.ok) {
      throw new FigmaAPIError(
        `Failed to fetch Figma images: ${response.statusText}`,
        response.status
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof FigmaAPIError) {
      throw error;
    }
    throw new FigmaAPIError('Network error while fetching Figma images');
  }
}

export async function getFigmaFrames(
  fileKey: string,
  accessToken: string
): Promise<FigmaFrame[]> {
  const file = await fetchFigmaFile(fileKey, accessToken);
  const frames: FigmaFrame[] = [];

  function traverseNodes(node: any) {
    if (node.type === 'FRAME' || node.type === 'COMPONENT') {
      frames.push({
        id: node.id,
        name: node.name,
        imageUrl: '',
      });
    }
    if (node.children) {
      node.children.forEach(traverseNodes);
    }
  }

  if (file.document.children) {
    file.document.children.forEach(traverseNodes);
  }

  const frameIds = frames.map(f => f.id);
  if (frameIds.length > 0) {
    const images = await fetchFigmaImages(fileKey, accessToken, { ids: frameIds });
    frames.forEach(frame => {
      frame.imageUrl = images.images[frame.id] || '';
    });
  }

  return frames;
}
