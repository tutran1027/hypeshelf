// types for recommendations
export interface Recommendation {
  _id: string;
  title: string;
  genre: string;
  link: string;
  blurb: string;
  createdBy: string; // clerk user id
  createdAt: number; // unix timestamp
  staffPick: boolean;
}

export interface RecommendationFormData {
  title: string;
  genre: string;
  link: string;
  blurb: string;
}

// user roles
export type UserRole = "admin" | "user";

// genre options
export const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Fantasy",
  "Mystery",
  "Thriller",
  "Romance",
  "Biography",
  "History",
  "Science",
  "Technology",
  "Philosophy",
  "Other",
] as const;

export type Genre = (typeof GENRES)[number];
