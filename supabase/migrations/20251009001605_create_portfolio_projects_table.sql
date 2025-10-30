/*
  # Create Portfolio Projects Table

  1. New Tables
    - `portfolio_projects`
      - `id` (uuid, primary key) - Unique identifier for each project
      - `title` (text) - Project title
      - `description` (text) - Project description
      - `category` (text) - Project category (e.g., E-commerce, Legal, Fitness)
      - `figma_node_id` (text, nullable) - Figma frame/component ID for syncing
      - `image_url` (text) - URL to project image (from Figma or fallback)
      - `url` (text, nullable) - Live project URL
      - `display_order` (integer) - Order for displaying projects
      - `is_active` (boolean) - Whether to display the project
      - `last_synced` (timestamptz, nullable) - Last time Figma data was synced
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `portfolio_projects` table
    - Add policy for public read access (anyone can view portfolio)
    - Add policy for authenticated admin operations (future use)

  3. Indexes
    - Index on `display_order` for efficient sorting
    - Index on `is_active` for filtering active projects
*/

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  figma_node_id text,
  image_url text NOT NULL,
  url text,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  last_synced timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_portfolio_projects_display_order 
  ON portfolio_projects(display_order);

CREATE INDEX IF NOT EXISTS idx_portfolio_projects_active 
  ON portfolio_projects(is_active);

ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active portfolio projects"
  ON portfolio_projects
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated users can insert portfolio projects"
  ON portfolio_projects
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update portfolio projects"
  ON portfolio_projects
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete portfolio projects"
  ON portfolio_projects
  FOR DELETE
  TO authenticated
  USING (true);

INSERT INTO portfolio_projects (title, description, category, image_url, url, display_order) VALUES
  ('Sora', 'Modern e-commerce website with product recommendations', 'E-commerce', 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', 'https://lovely-starburst-0408a9.netlify.app/', 1),
  ('Justice & Associates', 'Professional law firm website with client portal integration', 'Legal', 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', 'https://transcendent-smakager-1dafe5.netlify.app/', 2),
  ('GreenScape Solutions', 'Landscaping service platform with project showcase', 'Landscaping', 'https://images.unsplash.com/photo-1558904541-efa843a96f01?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', 'https://playful-dolphin-d8e6d9.netlify.app/', 3),
  ('PrimeView Properties', 'Real estate platform with virtual tour capabilities', 'Real Estate', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', 'https://visionary-otter-d427f8.netlify.app/', 4),
  ('Fitlyfestyle', 'Personal training platform with workout tracking', 'Fitness', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80', 'https://coruscating-lollipop-b568e8.netlify.app/', 5)
ON CONFLICT DO NOTHING;
