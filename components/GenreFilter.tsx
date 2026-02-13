"use client";

import { GENRES, type Genre } from "@/types/recommendations";

// TODO: add genre filtering - need state and call getByGenre
export function GenreFilter() {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Filter by Genre
      </label>
      <select className="border rounded-md px-3 py-2">
        <option value="">All Genres</option>
        {GENRES.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
      {/* TODO: onChange handler */}
    </div>
  );
}
