export const figmaConfig = {
  accessToken: import.meta.env.VITE_FIGMA_ACCESS_TOKEN || '',
  fileKey: import.meta.env.VITE_FIGMA_FILE_KEY || '',
};

export function validateFigmaConfig(): boolean {
  return Boolean(figmaConfig.accessToken && figmaConfig.fileKey);
}
