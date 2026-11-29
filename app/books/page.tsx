import type { Metadata } from "next";
import { BookFinder } from "@/components/books";
import { Spark } from "@/components/doodles";
export const metadata: Metadata = { title: "Meet the books" };
export default function Books() {
  return (
    <section className="container page-space">
      <header className="page-heading">
        <span className="handwritten">There’s a story for that.</span>
        <h1>
          Pick a little
          <br />
          <span>adventure.</span>
        </h1>
        <p>
          Six books for reading together, reading a little more,
          <br />
          and saying “just one more page.”
        </p>
        <Spark />
      </header>
      <BookFinder />
    </section>
  );
}
