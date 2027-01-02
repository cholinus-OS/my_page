import booksRaw from "@/content/books/data.json";

export interface BookStoreLink {
  name: string;
  formatLabel: string;
  url: string;
  primary?: boolean;
}

export interface BookPartSection {
  label: string;
  title: string;
  items: string[];
}

export interface BookPrincipleCard {
  badge: string;
  description: string;
  tone: "emerald" | "amber" | "rose" | "teal" | "indigo";
}

export interface BookCorePrinciples {
  heading: string;
  paragraphs: string[];
  cards: BookPrincipleCard[];
}

export interface BookItem {
  slug: string;
  seriesNumber: number;
  title: string;
  subtitle: string;
  tagline: string;
  author: string;
  authorRole: string;
  publisher?: string;
  isbn?: string;
  format: string;
  publishedDate: string;
  status: "published" | "upcoming";
  coverImage: string;
  coverAlt: string;
  hookQuestion: string;
  shortSummary: string;
  description: string[];
  partStructure: BookPartSection[];
  bodyPartsLabel?: string;
  bodyParts: string[];
  exerciseStepsLabel?: string;
  exerciseSteps: string[];
  corePrinciples?: BookCorePrinciples;
  recommendedFor: string[];
  disclaimer: string;
  storyPostSlug?: string;
  storyPostHeading?: string;
  storyPostTitle?: string;
  recommendedToolSlug?: "rehab-routine" | "rehab-timeline" | "clinic-prep";
  recommendedToolBadge?: string;
  stores: BookStoreLink[];
  keywords: string[];
}

const allBooks: BookItem[] = booksRaw as BookItem[];

export function getAllBooks(): BookItem[] {
  return [...allBooks].sort((a, b) => b.seriesNumber - a.seriesNumber);
}

export function getPublishedBooks(): BookItem[] {
  return getAllBooks().filter((book) => book.status === "published");
}

export function getFeaturedBook(): BookItem | undefined {
  const published = getPublishedBooks();
  return published[0] ?? getAllBooks()[0];
}

export function getBookBySlug(slug: string): BookItem | undefined {
  return allBooks.find((book) => book.slug === slug);
}

export function getPrimaryStore(book: BookItem): BookStoreLink | undefined {
  return book.stores.find((store) => store.primary) ?? book.stores[0];
}
