import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { makeStarter, nextIndex, filterBooks } from "../lib/play.mjs";
const books = JSON.parse(
  await readFile(new URL("../data/books.json", import.meta.url)),
);
const play = JSON.parse(
  await readFile(new URL("../data/playroom.json", import.meta.url)),
);
test("exactly six distinct books have complete reading material and valid age ranges", () => {
  assert.equal(books.length, 6);
  assert.equal(new Set(books.map((b) => b.slug)).size, 6);
  assert.equal(new Set(books.map((b) => b.title)).size, 6);
  assert.equal(books.filter((b) => b.format === "Picture book").length, 4);
  assert.equal(
    books.filter((b) => b.format === "Early chapter book").length,
    2,
  );
  for (const book of books) {
    assert.match(book.slug, /^[a-z]+(?:-[a-z]+)*$/);
    assert.ok(
      book.ageMin >= 3 && book.ageMax <= 9 && book.ageMax >= book.ageMin,
    );
    assert.equal(book.preview.length, 4);
    assert.equal(book.questions.length, 3);
    assert.equal(book.summary.length, 2);
    assert.ok(book.preview.join(" ").split(/\s+/).length > 90);
    assert.ok(
      book.activity.drawPrompt &&
        book.activity.talkPrompt &&
        book.activity.makePrompt,
    );
  }
});
test("every cover and PDF activity exists and has different content", async () => {
  const covers = [],
    pdfs = [];
  for (const book of books) {
    const c = new URL(`../public/images/${book.slug}.webp`, import.meta.url);
    assert.ok((await stat(c)).size > 10000);
    covers.push(
      createHash("sha256")
        .update(await readFile(c))
        .digest("hex"),
    );
    const p = new URL(`../public/activities/${book.slug}.pdf`, import.meta.url);
    const bytes = await readFile(p);
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    assert.ok(bytes.length > 10000);
    pdfs.push(createHash("sha256").update(bytes).digest("hex"));
  }
  assert.equal(new Set(covers).size, 6);
  assert.equal(new Set(pdfs).size, 6);
});
test("age filtering includes overlapping ranges and combines with moment and search", () => {
  assert.equal(filterBooks(books, "all", "all", "").length, 6);
  assert.ok(
    filterBooks(books, "chapters", "all", "").every((b) => b.ageMax >= 8),
  );
  assert.equal(
    filterBooks(books, "little", "Bedtime", "").map((b) => b.slug)[0],
    "milo-and-the-pocket-sized-moon",
  );
  assert.equal(filterBooks(books, "all", "all", "pip")[0].moment, "Giggles");
  assert.equal(filterBooks(books, "chapters", "Bedtime", "").length, 0);
  assert.equal(filterBooks(books, "all", "all", "zzzzzz").length, 0);
});
test("story shuffle changes each part and all 216 combinations make complete prompts", () => {
  for (let n = 0; n < 6; n++) {
    assert.notEqual(
      nextIndex(n, 6, () => 0),
      n,
    );
    assert.notEqual(
      nextIndex(n, 6, () => 0.999999),
      n,
    );
    assert.ok(
      nextIndex(n, 6, () => 0.5) >= 0 && nextIndex(n, 6, () => 0.5) < 6,
    );
  }
  assert.equal(nextIndex(0, 1), 0);
  const starters = new Set();
  for (let a = 0; a < 6; a++)
    for (let b = 0; b < 6; b++)
      for (let c = 0; c < 6; c++) {
        const result = makeStarter(play, [a, b, c]);
        assert.ok(result.startsWith("One day, "));
        assert.ok(result.endsWith("What happens next?"));
        assert.ok(!result.includes("undefined"));
        starters.add(result);
      }
  assert.equal(starters.size, 216);
  assert.equal(play.bingo.length, 9);
  assert.equal(new Set(play.bingo.map((item) => item.id)).size, 9);
});
