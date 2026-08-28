"use server";

import { Suspense } from "react";
import { getPhotosByCategory } from "@/library/getPhotos";
import type { Photo, Category } from "@/library/getPhotos";
import ClientMasonryGrid from "@/components/ClientMasonryGrid";

function PhotoGridSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto py-6">
      <div className="flex w-auto -ml-4">
        <div className="pl-4 bg-clip-padding flex-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="rounded-xl overflow-hidden shadow-md mb-4 animate-pulse">
              <div className={`w-full bg-gray-200 ${
                i % 3 === 0 ? 'h-48' : i % 3 === 1 ? 'h-64' : 'h-56'
              }`}></div>
              <div className="p-3">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="pl-4 bg-clip-padding flex-1 hidden sm:block">
          {[...Array(3)].map((_, i) => (
            <div key={i + 3} className="rounded-xl overflow-hidden shadow-md mb-4 animate-pulse">
              <div className={`w-full bg-gray-200 ${
                (i + 1) % 3 === 0 ? 'h-56' : (i + 1) % 3 === 1 ? 'h-48' : 'h-64'
              }`}></div>
              <div className="p-3">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="pl-4 bg-clip-padding flex-1 hidden lg:block">
          {[...Array(3)].map((_, i) => (
            <div key={i + 6} className="rounded-xl overflow-hidden shadow-md mb-4 animate-pulse">
              <div className={`w-full bg-gray-200 ${
                (i + 2) % 3 === 0 ? 'h-64' : (i + 2) % 3 === 1 ? 'h-56' : 'h-48'
              }`}></div>
              <div className="p-3">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="pl-4 bg-clip-padding flex-1 hidden xl:block">
          {[...Array(3)].map((_, i) => (
            <div key={i + 9} className="rounded-xl overflow-hidden shadow-md mb-4 animate-pulse">
              <div className={`w-full bg-gray-200 ${
                (i + 3) % 3 === 0 ? 'h-48' : (i + 3) % 3 === 1 ? 'h-64' : 'h-56'
              }`}></div>
              <div className="p-3">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function PhotoList() {
  const categories: Category[] = ["event", "graduation", "wedding"];

  const PHOTOS_PER_CATEGORY = 10;

  const photoArrays = await Promise.all(
    categories.map((category) =>
      getPhotosByCategory(category)
        .then((photos) => photos.slice(0, PHOTOS_PER_CATEGORY))
        .catch((err) => {
          console.error(`Failed to load ${category} photos:`, err);
          return [] as Photo[];
        })
    )
  );

  const allPhotos = photoArrays.flat().sort(() => Math.random() - 0.5);

  if (allPhotos.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto py-12">
        <div className="text-center text-gray-500">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No photos found</h3>
            <p className="text-sm">Check that photos are uploaded to Cloudinary under portfolio/event/foto, portfolio/graduation/foto, portfolio/wedding/foto</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<PhotoGridSkeleton />}>
      <ClientMasonryGrid photos={allPhotos} />
    </Suspense>
  );
}
