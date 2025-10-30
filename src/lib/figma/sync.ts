import { supabase } from '../supabase/client';
import { getFigmaFrames } from './api';
import { figmaConfig } from './config';
import type { PortfolioProject } from './types';

export async function syncProjectWithFigma(projectId: string): Promise<void> {
  const { data: project, error: fetchError } = await supabase
    .from('portfolio_projects')
    .select('*')
    .eq('id', projectId)
    .maybeSingle();

  if (fetchError || !project) {
    throw new Error('Project not found');
  }

  if (!project.figma_node_id) {
    throw new Error('Project does not have a Figma node ID');
  }

  const frames = await getFigmaFrames(figmaConfig.fileKey, figmaConfig.accessToken);
  const frame = frames.find(f => f.id === project.figma_node_id);

  if (!frame || !frame.imageUrl) {
    throw new Error('Figma frame not found or image unavailable');
  }

  const { error: updateError } = await supabase
    .from('portfolio_projects')
    .update({
      image_url: frame.imageUrl,
      last_synced: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', projectId);

  if (updateError) {
    throw new Error('Failed to update project');
  }
}

export async function syncAllProjectsWithFigma(): Promise<void> {
  const { data: projects, error } = await supabase
    .from('portfolio_projects')
    .select('*')
    .not('figma_node_id', 'is', null);

  if (error || !projects) {
    throw new Error('Failed to fetch projects');
  }

  for (const project of projects) {
    try {
      await syncProjectWithFigma(project.id);
    } catch (err) {
      console.error(`Failed to sync project ${project.id}:`, err);
    }
  }
}

export async function checkSyncStatus(projectId: string): Promise<boolean> {
  const { data: project } = await supabase
    .from('portfolio_projects')
    .select('last_synced, figma_node_id')
    .eq('id', projectId)
    .maybeSingle();

  if (!project || !project.figma_node_id) {
    return false;
  }

  if (!project.last_synced) {
    return false;
  }

  const lastSynced = new Date(project.last_synced);
  const now = new Date();
  const hoursSinceSync = (now.getTime() - lastSynced.getTime()) / (1000 * 60 * 60);

  return hoursSinceSync < 24;
}
