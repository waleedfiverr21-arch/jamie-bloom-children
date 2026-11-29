import type { Metadata } from "next";
import { HappyPost } from "@/components/forms";
import { Spark } from "@/components/doodles";
export const metadata: Metadata = { title: "A little happy post" };
export default function Newsletter() {
  return (
    <section className="container newsletter-page">
      <div>
        <span className="handwritten">
          For the grown-ups with busy bookshelves.
        </span>
        <h1>
          A little
          <br />
          <span>happy post.</span>
        </h1>
        <p>
          New-book notes, reading ideas and things to make together. A small
          hello from the person behind the what-ifs.
        </p>
        <div className="post-sticker">
          <Spark />
          <span>
            Good things.
            <br />
            For grown-ups.
            <br />
            About little readers.
          </span>
        </div>
      </div>
      <div className="newsletter-card">
        <HappyPost />
      </div>
    </section>
  );
}
