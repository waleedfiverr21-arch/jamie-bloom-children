"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { books, Book, cover } from "@/lib/books";
import { filterBooks } from "@/lib/play.mjs";
export function BookCard({ book }: { book: Book }) {
  return (
    <article
      className="book-card"
      style={{ "--book-color": book.color } as React.CSSProperties}
    >
      <Link
        className="book-picture"
        href={`/books/${book.slug}/`}
        aria-label={`Meet ${book.title}`}
      >
        <img
          src={cover(book)}
          width="360"
          height="540"
          alt={`${book.title} by Jamie Bloom, original illustrated cover`}
          loading="lazy"
        />
      </Link>
      <div className="book-card-copy">
        <p className="age-label">
          Ages {book.ageMin}–{book.ageMax}
          <span>{book.moment}</span>
        </p>
        <h3>
          <Link href={`/books/${book.slug}/`}>{book.title}</Link>
        </h3>
        <p>{book.tagline}</p>
        <Link className="text-link" href={`/books/${book.slug}/`}>
          Take a peek
        </Link>
      </div>
    </article>
  );
}
export function BookParade() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);
  function update() {
    const el = ref.current;
    if (el) {
      setStart(el.scrollLeft <= 4);
      setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    }
  }
  useEffect(() => {
    update();
    const el = ref.current;
    const observer = new ResizeObserver(update);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  function slide(direction: number) {
    const el = ref.current;
    if (el)
      el.scrollBy({
        left: el.clientWidth * direction,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  }
  return (
    <>
      <div
        className="book-parade"
        ref={ref}
        onScroll={update}
        tabIndex={0}
        aria-label="Six-book parade"
      >
        {books.map((book) => (
          <BookCard key={book.slug} book={book} />
        ))}
      </div>
      <div className="parade-controls">
        <span>Six books. Plenty of places to start.</span>
        <div>
          <button type="button" onClick={() => slide(-1)} disabled={start}>
            Back a bit
          </button>
          <button type="button" onClick={() => slide(1)} disabled={end}>
            More books
          </button>
        </div>
      </div>
    </>
  );
}
export function BookFinder() {
  const [age, setAge] = useState("all");
  const [moment, setMoment] = useState("all");
  const [query, setQuery] = useState("");
  const list = filterBooks(books, age, moment, query);
  return (
    <>
      <div className="book-finder">
        <div className="finder-field">
          <label htmlFor="reader-age">A little help with ages</label>
          <select
            id="reader-age"
            value={age}
            onChange={(event) => setAge(event.target.value)}
          >
            <option value="all">All ages</option>
            <option value="little">Ages 3–5</option>
            <option value="growing">Ages 6–7</option>
            <option value="chapters">Ages 8–9</option>
          </select>
        </div>
        <div className="finder-field">
          <label htmlFor="book-moment">What are we in the mood for?</label>
          <select
            id="book-moment"
            value={moment}
            onChange={(event) => setMoment(event.target.value)}
          >
            <option value="all">A bit of everything</option>
            {books.map((book) => (
              <option value={book.moment} key={book.slug}>
                {book.moment}
              </option>
            ))}
          </select>
        </div>
        <div className="finder-field">
          <label htmlFor="kids-book-search">Looking for something?</label>
          <input
            type="search"
            id="kids-book-search"
            placeholder="A title or character"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <p className="finder-count" aria-live="polite">
        {list.length} {list.length === 1 ? "book" : "books"} to meet. Age ranges
        are a guide; follow your reader’s interests.
      </p>
      {list.length ? (
        <div className="books-grid">
          {list.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="no-books">
          <h2>No books in this little corner.</h2>
          <p>Try another age, mood or word.</p>
          <button
            type="button"
            className="button tomato"
            onClick={() => {
              setAge("all");
              setMoment("all");
              setQuery("");
            }}
          >
            Show all six books
          </button>
        </div>
      )}
    </>
  );
}
