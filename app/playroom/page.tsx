import type { Metadata } from "next";
import { StoryMachine, ReadingBingo } from "@/components/playroom";
export const metadata: Metadata = { title: "The playroom" };
export default function Playroom() {
  return (
    <section className="container playroom-page">
      <header className="page-heading">
        <span className="handwritten">
          Imaginations welcome. Shoes optional.
        </span>
        <h1>
          Let’s make
          <br />
          <span>something up.</span>
        </h1>
        <p>
          A story starter, a bingo board and a whole lot of what-if.
          <br />
          Try them on your own or with a grown-up.
        </p>
      </header>
      <StoryMachine />
      <ReadingBingo />
    </section>
  );
}
