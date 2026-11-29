"use client";
import { useEffect, useState } from "react";
import data from "@/data/playroom.json";
import { makeStarter, nextIndex } from "@/lib/play.mjs";
import { Dice, Pencil, Spark, Tick } from "./doodles";
export function StoryMachine() {
  const [indices, setIndices] = useState([0, 0, 0]);
  const [round, setRound] = useState(0);
  const starter = makeStarter(data, indices);
  function shuffle() {
    setIndices((previous) =>
      previous.map((n, index) =>
        nextIndex(
          n,
          [data.characters.length, data.settings.length, data.surprises.length][
            index
          ],
        ),
      ),
    );
    setRound((n) => n + 1);
  }
  return (
    <section className="story-machine" aria-labelledby="machine-title">
      <div className="activity-heading">
        <span className="handwritten">Ready, steady, make-believe!</span>
        <h2 id="machine-title">
          The tiny tale machine<span>.</span>
        </h2>
        <p>
          Pick up these three ideas and tell us what happens next. You can say
          it, draw it or write it.
        </p>
      </div>
      <div className="story-parts" key={round}>
        <div>
          <span>WHO?</span>
          <h3>{data.characters[indices[0]]}</h3>
          <Dice />
        </div>
        <div>
          <span>WHERE?</span>
          <h3>{data.settings[indices[1]]}</h3>
          <Spark />
        </div>
        <div>
          <span>UH-OH!</span>
          <h3>{data.surprises[indices[2]]}</h3>
          <Pencil />
        </div>
      </div>
      <div className="story-output" aria-live="polite">
        <span>Your story starts here…</span>
        <p>{starter}</p>
      </div>
      <div className="machine-controls">
        <button type="button" className="button tomato" onClick={shuffle}>
          <Dice />
          Shuffle a story
        </button>
        <a
          className="text-link"
          href={`data:text/plain;charset=utf-8,${encodeURIComponent("MY TINY TALE STARTER\n\n" + starter + "\n\nAn original Jamie Bloom portfolio playroom prompt. Keep telling the story in your own words!")}`}
          download="my-tiny-tale-starter.txt"
        >
          Keep my story starter
        </a>
      </div>
      <p className="play-note">
        No account, no names, no saving your story online. Just your
        imagination.
      </p>
    </section>
  );
}
export function ReadingBingo() {
  const [checked, setChecked] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("jamie-bloom-bingo") || "[]",
      );
      if (Array.isArray(saved))
        setChecked([
          ...new Set(
            saved.filter((id) => data.bingo.some((item) => item.id === id)),
          ),
        ]);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("jamie-bloom-bingo", JSON.stringify(checked));
      } catch {}
  }, [checked, ready]);
  function toggle(id: string) {
    setChecked((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  }
  return (
    <section className="reading-bingo" aria-labelledby="bingo-title">
      <div className="activity-heading">
        <span className="handwritten">One book. Lots of ways to play.</span>
        <h2 id="bingo-title">
          A little reading bingo<span>.</span>
        </h2>
        <p>
          Try an idea while you read together. Tick it when you’ve given it a
          go. There’s no hurry to finish.
        </p>
      </div>
      <fieldset className="bingo-grid">
        <legend className="sr-only">Reading activities</legend>
        {data.bingo.map((item) => (
          <label
            key={item.id}
            className={checked.includes(item.id) ? "done" : ""}
          >
            <input
              type="checkbox"
              checked={checked.includes(item.id)}
              onChange={() => toggle(item.id)}
            />
            <span className="bingo-tick">
              <Tick />
            </span>
            <span>{item.text}</span>
          </label>
        ))}
      </fieldset>
      <div className="bingo-bottom">
        <p aria-live="polite">
          {checked.length} of {data.bingo.length} little adventures tried.
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => setChecked([])}
        >
          Start a fresh board
        </button>
      </div>
      {checked.length === data.bingo.length && (
        <div className="bingo-celebration" role="status">
          <Spark />
          <h3>Look at all that lovely reading!</h3>
          <p>
            Try the ideas again with another book, or make up a new one of your
            own.
          </p>
          <Spark />
        </div>
      )}
      <p className="play-note">
        Only these ticks are saved in this browser. You can clear them on the
        privacy page.
      </p>
    </section>
  );
}
