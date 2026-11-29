import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { books, getBook, cover, activity } from "@/lib/books";
import { BookCard } from "@/components/books";
import { Spark, BookIcon, Pencil } from "@/components/doodles";
export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  return { title: book?.title || "Book not found", description: book?.tagline };
}
export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();
  const related = books.filter((b) => b.slug !== slug).slice(0, 3);
  return (
    <>
      <section className="book-hero" style={{ background: book.color }}>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/books/">All the books</Link>
            <span>/</span>
            <span>{book.title}</span>
          </nav>
          <div className="book-hero-grid">
            <div>
              <p className="book-facts">
                Ages {book.ageMin}–{book.ageMax}
                <span>{book.format}</span>
              </p>
              <h1>
                {book.title}
                <span>.</span>
              </h1>
              <p className="book-tagline">{book.tagline}</p>
              <div className="book-summary">
                {book.summary.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <a href="#peek" className="button tomato">
                Read a little together
                <BookIcon />
              </a>
              <p className="concept-label">
                An original fictional book concept.
              </p>
            </div>
            <figure>
              <img
                src={cover(book)}
                width="480"
                height="720"
                alt={`${book.title} by Jamie Bloom, original illustrated cover`}
              />
              <figcaption>Meet {book.character}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="container book-peek" id="peek">
        <div className="peek-heading">
          <span className="handwritten">Pull up a comfy chair.</span>
          <h2>
            A little bit
            <br />
            <span>of the story.</span>
          </h2>
          <p>
            Share the opening together, then see what you think might happen
            next.
          </p>
        </div>
        <details className="story-preview">
          <summary>
            <BookIcon />
            Open the story preview<span aria-hidden="true">+</span>
          </summary>
          <div className="story-preview-copy">
            <p className="preview-byline">
              {book.title}
              <br />
              <span>by Jamie Bloom</span>
            </p>
            {book.preview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <span className="preview-end">
              <Spark />
              End of the original preview
            </span>
          </div>
        </details>
      </section>
      <section className="talk-section">
        <div className="container">
          <span className="handwritten">Let’s have a little think.</span>
          <h2>
            Three things to
            <br />
            <span>talk about.</span>
          </h2>
          <div className="question-cards">
            {book.questions.map((q) => (
              <div key={q}>
                <Spark />
                <p>{q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container book-activity">
        <span className="activity-sticker">
          <Pencil />
        </span>
        <div>
          <span className="handwritten">Keep the adventure going.</span>
          <h2>
            {book.activity.drawTitle}
            <span>!</span>
          </h2>
          <p>{book.activity.drawPrompt}</p>
          <p className="resource-meta">
            One printable A4 page · Three reading activities · No signup
          </p>
        </div>
        <a href={activity(book)} download className="button sunshine">
          Get the activity PDF
          <Pencil />
        </a>
      </section>
      <section className="container related-books">
        <div className="section-heading">
          <h2>
            Another little
            <br />
            <span>what-if?</span>
          </h2>
          <Link href="/books/" className="text-link">
            Meet all six books
          </Link>
        </div>
        <div className="books-grid">
          {related.map((b) => (
            <BookCard key={b.slug} book={b} />
          ))}
        </div>
      </section>
    </>
  );
}
