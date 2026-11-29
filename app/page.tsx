import Link from "next/link";
import { BookParade } from "@/components/books";
import { HappyPost } from "@/components/forms";
import { Spark, Pencil, Dice, BookIcon } from "@/components/doodles";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="handwritten">Hello, little world!</span>
            <h1>
              Small books.
              <br />
              <span>BIG adventures.</span>
            </h1>
            <p>
              For bedtime giggles, brave little moments
              <br className="desktop-break" /> and imaginations that won’t sit
              still.
            </p>
            <div className="hero-actions">
              <Link href="/books/" className="button tomato">
                Meet the books
                <BookIcon />
              </Link>
              <Link href="/playroom/" className="text-link">
                Let’s make something up
              </Link>
            </div>
            <div className="hero-byline">
              <span className="byline-spark">
                <Spark />
              </span>
              <p>
                Stories by Jamie Bloom
                <br />
                <small>For curious readers, ages 3–9</small>
              </p>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/storybook-hero.webp"
              alt="Original storybook illustration: a raccoon, little dragon, moon and submarine tumble out of an open book"
              width="1536"
              height="1024"
              fetchPriority="high"
            />
            <span className="hero-sticker">
              Just add
              <br />
              <strong>imagination!</strong>
            </span>
          </div>
        </div>
        <div className="hero-squiggle" aria-hidden="true" />
      </section>
      <section className="container parade-section">
        <div className="section-heading">
          <div>
            <span className="handwritten">Who shall we meet today?</span>
            <h2>
              A whole shelf
              <br />
              of <span>what-ifs.</span>
            </h2>
          </div>
          <div>
            <p>
              Some small. Some silly.
              <br />
              All with somewhere lovely to go.
            </p>
            <Link href="/books/" className="text-link">
              Browse all six books
            </Link>
          </div>
        </div>
        <BookParade />
      </section>
      <section className="play-invitation">
        <div className="container play-invitation-grid">
          <div className="idea-cards" aria-hidden="true">
            <div>
              <Dice />
              <span>
                A dragon
                <br />
                with the hiccups
              </span>
            </div>
            <div>
              <Pencil />
              <span>
                A cloud
                <br />
                with a doorbell
              </span>
            </div>
            <div>
              <Spark />
              <span>
                What could
                <br />
                happen next?
              </span>
            </div>
          </div>
          <div className="play-invitation-copy">
            <span className="handwritten">
              Psst. You’re a storyteller, too.
            </span>
            <h2>
              Big ideas.
              <br />
              No <span>wrong answers.</span>
            </h2>
            <p>
              Shuffle a tiny tale. Try a little reading bingo. Make a glorious,
              imaginary mess.
            </p>
            <Link href="/playroom/" className="button tomato">
              Into the playroom
              <Dice />
            </Link>
          </div>
        </div>
      </section>
      <section className="container jamie-intro">
        <div className="jamie-photo">
          <img
            src="/images/jamie-portrait.webp"
            alt="Editorial portrait of the fictional children's author Jamie Bloom at his drawing desk"
            width="480"
            height="600"
            loading="lazy"
          />
          <span className="photo-sticky">
            Chief what-if
            <br />
            wonderer.
          </span>
          <Spark />
        </div>
        <div>
          <span className="handwritten">Hello! I’m Jamie.</span>
          <h2>
            I ask a lot
            <br />
            of <span>“what if?”</span>
          </h2>
          <p>
            What if a raccoon found the moon? What if a dragon made breakfast?
            What if the most ordinary Tuesday turned into something rather
            extraordinary?
          </p>
          <p>
            That’s usually how a story starts. With a small question and a
            pencil that’s feeling optimistic.
          </p>
          <Link href="/about/" className="button sky">
            Meet the person behind the pages
            <Pencil />
          </Link>
        </div>
      </section>
      <section className="grownup-banner">
        <div className="container grownup-banner-inner">
          <span className="grownup-stamp">
            <BookIcon />
          </span>
          <div>
            <span className="handwritten">
              A little something for the grown-ups.
            </span>
            <h2>
              Read it. Talk about it.
              <br />
              <span>Make something from it.</span>
            </h2>
            <p>
              Six printable activity sheets. Questions to get you chatting.
              <br />A good place to start after “the end.”
            </p>
          </div>
          <Link href="/grown-ups/" className="button sunshine">
            Find an activity
            <Pencil />
          </Link>
        </div>
      </section>
      <section className="container happy-post-section">
        <div>
          <span className="handwritten">A little happy post.</span>
          <h2>
            Good stories.
            <br />
            <span>Nice things to make.</span>
          </h2>
          <p>
            Book news and reading ideas for the grown-ups who keep the pages
            turning.
          </p>
        </div>
        <HappyPost id="home-post" />
      </section>
    </>
  );
}
