import data from "@/data/books.json";
export type Book = {
  slug: string;
  title: string;
  format: string;
  ageMin: number;
  ageMax: number;
  moment: string;
  character: string;
  tagline: string;
  color: string;
  summary: string[];
  preview: string[];
  questions: string[];
  activity: {
    drawTitle: string;
    drawPrompt: string;
    talkPrompt: string;
    makePrompt: string;
  };
};
export const books: Book[] = data;
export const getBook = (slug: string) =>
  books.find((book) => book.slug === slug);
export const cover = (book: Book) => `/images/${book.slug}.webp`;
export const activity = (book: Book) => `/activities/${book.slug}.pdf`;
