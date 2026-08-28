import cloudinary from './cloudinaryClient';

export type Category = 'event' | 'wedding' | 'graduation';

export type Photo = {
  id: string;
  url: string;
  name: string;
  category: Category;
};

const CATEGORY_FOLDER_MAP: Record<Category, string> = {
  event: 'portfolio/event/foto',
  wedding: 'portfolio/wedding/foto',
  graduation: 'portfolio/graduation/foto',
};

export async function getPhotosByCategory(category: Category): Promise<Photo[]> {
  const folder = CATEGORY_FOLDER_MAP[category];

  try {
    const result = await cloudinary.search
      .expression(`folder:${folder} AND resource_type:image`)
      .sort_by('created_at', 'desc')
      .max_results(100)
      .execute();

    return (result.resources as { public_id: string; secure_url: string; filename: string }[]).map((r) => ({
      id: r.public_id,
      url: r.secure_url,
      name: r.filename,
      category,
    }));
  } catch (error) {
    console.error('Failed to fetch photos:', error);
    return [];
  }
}
