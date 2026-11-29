import Link from "next/link";
import { Spark } from "@/components/doodles";
export default function Missing() {
  return (
    <section className="container missing-page">
      <Spark />
      <span className="handwritten">
        Well, that’s a funny place for a page.
      </span>
      <h1>
        It’s wandered
        <br />
        <span>off somewhere.</span>
      </h1>
      <p>Let’s go back to the books and try a different adventure.</p>
      <Link className="button tomato" href="/books/">
        Back to the bookshelf
      </Link>
    </section>
  );
}
