import type { Metadata } from "next";
import Link from "next/link";
import { books, cover, activity } from "@/lib/books";
import { Pencil, BookIcon } from "@/components/doodles";
export const metadata: Metadata = { title: "For grown-ups" };
export default function Grownups() {
  return (
    <section className="container page-space grownups-page">
      <header className="page-heading">
        <span className="handwritten">For the keepers of “one more page.”</span>
        <h1>
          A little help
          <br />
          <span>after the story.</span>
        </h1>
        <p>
          Read together. Ask a question. Make a little something.
          <br />
          These six activity sheets are ready when you are.
        </p>
      </header>
      <div className="grownup-tips">
        <div>
          <BookIcon />
          <h2>Follow the reader.</h2>
          <p>
            Pause where something catches their attention. Pictures count.
            Questions count. A favourite bit read twice counts, too.
          </p>
        </div>
        <div>
          <Pencil />
          <h2>Keep it playful.</h2>
          <p>
            Try one idea or all three. Draw, talk or tell a story together.
            There is no need to finish a sheet in one sitting.
          </p>
        </div>
      </div>
      <div className="resource-grid">
        {books.map((book) => (
          <article
            className="resource-card"
            key={book.slug}
            style={{ "--book-color": book.color } as React.CSSProperties}
          >
            <div>
              <img
                src={cover(book)}
                width="100"
                height="150"
                alt={`${book.title} cover`}
              />
              <span>
                Ages {book.ageMin}–{book.ageMax}
                <small>{book.moment}</small>
              </span>
            </div>
            <h2>{book.title}</h2>
            <p>{book.activity.drawTitle}.</p>
            <a
              className="text-link"
              href={activity(book)}
              download
              aria-label={`Download activity for ${book.title}`}
            >
              Download activity PDF
            </a>
            <span className="resource-meta">1 A4 page · Draw, talk & make</span>
          </article>
        ))}
      </div>
      <div className="grownup-faq">
        <h2>A few useful little things.</h2>
        <details>
          <summary>Do I need to sign up?</summary>
          <p>
            No. Every activity PDF can be downloaded directly. The playroom also
            works without an account.
          </p>
        </details>
        <details>
          <summary>What will I need?</summary>
          <p>
            Paper, a pencil and a little time together. Colouring pencils are
            welcome. The activities do not need scissors, extra materials or an
            app.
          </p>
        </details>
        <details>
          <summary>How do the ages work?</summary>
          <p>
            The ranges are a guide to the fictional book concepts. Follow your
            reader’s interests and the kind of reading you are sharing. Picture
            books can be enjoyed together beyond the ages on their cards.
          </p>
        </details>
        <details>
          <summary>Are these real published books?</summary>
          <p>
            These six books and Jamie Bloom are original fictional concepts for
            a Chapterform author website portfolio. The opening previews and
            activity downloads are complete sample resources.
          </p>
        </details>
        <Link className="button sky" href="/contact/">
          Have another question?
        </Link>
      </div>
    </section>
  );
}
