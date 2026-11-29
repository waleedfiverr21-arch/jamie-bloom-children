import type { Metadata } from "next";
import Link from "next/link";
import { Spark, Pencil } from "@/components/doodles";
export const metadata: Metadata = { title: "Meet Jamie" };
export default function About() {
  return (
    <>
      <section className="container about-page">
        <div>
          <span className="handwritten">Hello! I’m Jamie.</span>
          <h1>
            I’m very serious
            <br />
            about <span>silly questions.</span>
          </h1>
          <p className="big-paragraph">
            The sort that begin with “What if…?” and end with a dragon trying to
            make toast.
          </p>
          <p>
            I write stories for the small, curious people who notice things
            grown-ups walk straight past. A leaf in a library book. A
            moon-shaped gap in the sky. A dog who looks just a little too
            innocent.
          </p>
          <p>
            Some stories are for the end of a busy day. Some are for a properly
            noisy giggle. Others leave a little room to wonder about friendship,
            new things and the kind of brave that happens one small step at a
            time.
          </p>
          <p>
            I like a story that gives you something to talk about after the last
            page. Or something to draw. Or a completely ridiculous voice to try
            out at breakfast.
          </p>
          <Link href="/books/" className="button tomato">
            Meet my six what-ifs
            <Pencil />
          </Link>
          <p className="concept-label">
            Jamie is a fictional author, created for this Chapterform portfolio.
          </p>
        </div>
        <div className="jamie-photo">
          <img
            src="/images/jamie-portrait.webp"
            alt="Fictional children's author Jamie Bloom smiling at his creative desk"
            width="600"
            height="750"
          />
          <span className="photo-sticky">
            Probably thinking
            <br />
            about dragons.
          </span>
          <Spark />
        </div>
      </section>
      <section className="about-notes">
        <div className="container">
          <span className="handwritten">Things I think belong in a story.</span>
          <div>
            <article>
              <h2>A good question.</h2>
              <p>One small what-if can open a very large door.</p>
            </article>
            <article>
              <h2>Room for everyone.</h2>
              <p>
                Different ways of thinking, noticing, moving and joining in.
              </p>
            </article>
            <article>
              <h2>A bit of a giggle.</h2>
              <p>Especially when the grown-up has to do the dragon voice.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
