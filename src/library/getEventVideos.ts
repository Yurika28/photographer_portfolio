import cloudinary from './cloudinaryClient';
import type { Category } from '@/library/getPhotos';

const CATEGORY_FOLDER_MAP: Record<Category, string> = {
  event: 'portfolio/event/video',
  graduation: 'portfolio/graduation/video',
  wedding: 'portfolio/wedding/video',
};

export type VideoItem = {
  id: string;
  source: 'cloudinary';
  url: string;
  category: Category;
};

export async function getEventVideosByCategory(category: Category): Promise<VideoItem[]> {
  const folder = CATEGORY_FOLDER_MAP[category];

  try {
    const result = await cloudinary.search
      .expression(`folder:${folder} AND resource_type:video`)
      .sort_by('created_at', 'desc')
      .max_results(50)
      .execute();

    return (result.resources as { public_id: string; secure_url: string }[]).map((r) => ({
      id: r.public_id,
      source: 'cloudinary' as const,
      url: r.secure_url,
      category,
    }));
  } catch (error) {
    console.error(`Failed to fetch ${category} videos:`, error);
    return [];
  }
}
