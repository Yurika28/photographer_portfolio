"use client";

import { useRouter } from "next/navigation";
import type { Category } from "@/library/getPhotos";

const categories: Category[] = ["event", "wedding", "graduation"];

export default function CategoryTabs({
  activeCategory,
  basePath,
}: {
  activeCategory: Category;
  basePath: "/foto" | "/videos";
}) {
  const router = useRouter();

  const handleClick = (category: Category) => {
    router.push(`${basePath}?category=${category}`);
  };

  return (
    <div className="flex justify-center gap-2 md:gap-4 py-6 md:py-8 px-4 bg-neutral-50">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => handleClick(category)}
            aria-current={isActive ? "page" : undefined}
            className={`px-3 py-1.5 md:px-6 md:py-2 text-sm md:text-base rounded-full bg-white text-black transition ${
              isActive
                ? "border-2 border-black"
                : "border-2 border-neutral-300 hover:bg-gray-100"
            }`} 
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        );
      })}
    </div>
  );
}
