/*
  # Update Portfolio Projects Images and Add New Projects

  This migration updates existing portfolio project images with actual screenshots
  and adds three new portfolio projects to the database.

  ## Changes Made

  ### 1. Updated Projects (Image URLs)
    - **GreenScape Solutions**: Updated to actual project screenshot
    - **Justice & Associates**: Updated to actual project screenshot
    - **Sora**: Updated to actual project screenshot
    - **Fitlyfestyle**: Updated to actual project screenshot

  ### 2. New Projects Added
    - **CTC Construction Services (Remodeling)**
      - Category: Construction/Remodeling
      - URL: https://ctconstructionsvc.com/
      - Description: Professional construction and remodeling services
      - Display Order: 6
    
    - **Meimma Foundation**
      - Category: Charity
      - URL: https://www.meimmafoundation.org/
      - Description: Non-profit organization website with donation integration
      - Display Order: 7
    
    - **I Pho with Chu Giau**
      - Category: Food Blog
      - URL: https://iphowithchugiau.com/
      - Description: Vietnamese food blog with recipes and restaurant reviews
      - Display Order: 8

  ## Important Notes
  - All image URLs use imgur.com hosting for reliability
  - Display order maintained for existing projects (1-5)
  - New projects added with sequential order (6-8)
  - All projects set as active for immediate display
*/

-- Update existing project images with actual screenshots
UPDATE portfolio_projects 
SET image_url = 'https://i.imgur.com/fcmukMJ.jpeg',
    updated_at = now()
WHERE title = 'GreenScape Solutions';

UPDATE portfolio_projects 
SET image_url = 'https://i.imgur.com/rkCeqBZ.png',
    updated_at = now()
WHERE title = 'Justice & Associates';

UPDATE portfolio_projects 
SET image_url = 'https://i.imgur.com/3QgTGFP.png',
    updated_at = now()
WHERE title = 'Sora';

UPDATE portfolio_projects 
SET image_url = 'https://i.imgur.com/6Pi24jL.png',
    updated_at = now()
WHERE title = 'Fitlyfestyle';

-- Insert new portfolio projects
INSERT INTO portfolio_projects (title, description, category, image_url, url, display_order, is_active)
VALUES
  (
    'CTC Construction Services',
    'Professional construction and remodeling services with project gallery',
    'Construction/Remodeling',
    'https://i.imgur.com/XZNUj2N.png',
    'https://ctconstructionsvc.com/',
    6,
    true
  ),
  (
    'Meimma Foundation',
    'Non-profit organization website with donation integration and impact stories',
    'Charity',
    'https://i.imgur.com/76cD0Qz.png',
    'https://www.meimmafoundation.org/',
    7,
    true
  ),
  (
    'I Pho with Chu Giau',
    'Vietnamese food blog with recipes and restaurant reviews',
    'Food Blog',
    'https://i.imgur.com/qVqUYmx.png',
    'https://iphowithchugiau.com/',
    8,
    true
  )
ON CONFLICT (id) DO NOTHING;
