import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase/client';
import type { PortfolioProject } from '../lib/figma/types';

interface UsePortfolioResult {
  projects: PortfolioProject[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function usePortfolio(): UsePortfolioResult {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('portfolio_projects')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (fetchError) {
        throw fetchError;
      }

      setProjects(data || []);
    } catch (err) {
      console.error('Error fetching portfolio projects:', err);
      setError('Failed to load portfolio projects');

      setProjects([
        {
          id: '1',
          title: 'Sora',
          description: 'Modern e-commerce website with product recommendations',
          category: 'E-commerce',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/3QgTGFP.png',
          url: 'https://lovely-starburst-0408a9.netlify.app/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '2',
          title: 'Justice & Associates',
          description: 'Professional law firm website with client portal integration',
          category: 'Legal',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/rkCeqBZ.png',
          url: 'https://transcendent-smakager-1dafe5.netlify.app/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '3',
          title: 'GreenScape Solutions',
          description: 'Landscaping service platform with project showcase',
          category: 'Landscaping',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/fcmukMJ.jpeg',
          url: 'https://playful-dolphin-d8e6d9.netlify.app/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '4',
          title: 'PrimeView Properties',
          description: 'Real estate platform with virtual tour capabilities',
          category: 'Real Estate',
          figma_node_id: null,
          image_url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
          url: 'https://visionary-otter-d427f8.netlify.app/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '5',
          title: 'Fitlyfestyle',
          description: 'Personal training platform with workout tracking',
          category: 'Fitness',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/6Pi24jL.png',
          url: 'https://coruscating-lollipop-b568e8.netlify.app/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '6',
          title: 'CTC Construction Services',
          description: 'Professional construction and remodeling services with project gallery',
          category: 'Construction/Remodeling',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/XZNUj2N.png',
          url: 'https://ctconstructionsvc.com/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '7',
          title: 'Meimma Foundation',
          description: 'Non-profit organization website with donation integration and impact stories',
          category: 'Charity',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/76cD0Qz.png',
          url: 'https://www.meimmafoundation.org/',
          last_synced: '',
          created_at: '',
        },
        {
          id: '8',
          title: 'I Pho with Chu Giau',
          description: 'Vietnamese food blog with recipes and restaurant reviews',
          category: 'Food Blog',
          figma_node_id: null,
          image_url: 'https://i.imgur.com/qVqUYmx.png',
          url: 'https://iphowithchugiau.com/',
          last_synced: '',
          created_at: '',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return {
    projects,
    loading,
    error,
    refetch: fetchProjects,
  };
}
