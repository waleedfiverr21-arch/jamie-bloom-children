import type { Book } from "./books";
export function nextIndex(
  previous: number,
  length: number,
  random?: () => number,
): number;
export function makeStarter(
  data: { characters: string[]; settings: string[]; surprises: string[] },
  indices: number[],
): string;
export function filterBooks(
  books: Book[],
  age: string,
  moment: string,
  query: string,
): Book[];
