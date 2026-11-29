"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { databaseConnected, recordSubmission } from "@/lib/submissions";
import { Spark, Pencil } from "./doodles";
export function HappyPost({ id = "happy-post" }: { id?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<"demo" | "connected" | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      setResult(
        await recordSubmission("dispatch", {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "")
            .trim()
            .toLowerCase(),
          consent: data.get("consent") === "on",
        }),
      );
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="post-success" role="status">
        <Spark />
        <h3>A little spot for happy post!</h3>
        <p>
          {result === "demo"
            ? "Your demo signup is saved in this browser. No email has been sent."
            : "Your grown-up signup has been recorded in the reader list."}
        </p>
        <Link href="/grown-ups/" className="text-link">
          Find a reading activity
        </Link>
        <button
          type="button"
          className="plain-button"
          onClick={() => setResult(null)}
        >
          Back to the form
        </button>
      </div>
    );
  return (
    <form className="post-form" onSubmit={submit}>
      <p className="grownup-label">A little note for grown-ups only</p>
      <div className="form-row">
        <div className="field">
          <label htmlFor={`${id}-name`}>Your first name</label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="given-name"
            maxLength={80}
            placeholder="Hello, grown-up!"
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>Your email address</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="Your grown-up email"
          />
        </div>
      </div>
      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>
          I’m a grown-up and would like reader updates. I’ve read the{" "}
          <Link href="/privacy/">privacy note.</Link>
        </span>
      </label>
      <button type="submit" className="button tomato" disabled={busy}>
        {busy ? "Saving your spot…" : "Yes to happy post!"}
        <Pencil />
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <p className="demo-note">
        {databaseConnected
          ? "Your details will be recorded in the configured reader list."
          : "Portfolio demo: signup details stay in this browser. No email is sent."}
      </p>
    </form>
  );
}
export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<"demo" | "connected" | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      setResult(
        await recordSubmission("message", {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "")
            .trim()
            .toLowerCase(),
          message: String(data.get("message") || "").trim(),
        }),
      );
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="contact-success" role="status">
        <Spark />
        <h2>
          What a lovely hello<span>!</span>
        </h2>
        <p>
          {result === "demo"
            ? "Your demo note is saved on this device. It has not been sent to an author."
            : "Your note has been recorded in the configured author database."}
        </p>
        <button
          type="button"
          className="button sky"
          onClick={() => setResult(null)}
        >
          Write another note
        </button>
      </div>
    );
  return (
    <form className="contact-form" onSubmit={submit}>
      <p className="grownup-label">For parents, teachers and other grown-ups</p>
      <div className="field">
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          name="name"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          placeholder="Your grown-up name"
        />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Your email address</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Where a reply would reach you"
        />
      </div>
      <div className="field">
        <label htmlFor="contact-message">Your note</label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={20}
          maxLength={3000}
          rows={5}
          placeholder="A question about a book, an activity or an idea…"
        />
      </div>
      <button type="submit" className="button tomato" disabled={busy}>
        {busy ? "Saving your note…" : "Leave a hello"}
        <Pencil />
      </button>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <p className="demo-note">
        {databaseConnected
          ? "Your note will be recorded in the configured database."
          : "Portfolio demo: notes stay on this device and are not sent."}
      </p>
    </form>
  );
}
export function ClearData() {
  const [cleared, setCleared] = useState(false);
  return (
    <div className="clear-data">
      <button
        type="button"
        className="button sky"
        onClick={() => {
          try {
            for (const key of [
              "jamie-bloom-post-demo",
              "jamie-bloom-notes-demo",
              "jamie-bloom-bingo",
            ])
              localStorage.removeItem(key);
            setCleared(true);
          } catch {
            setCleared(false);
          }
        }}
      >
        Clear this site's demo data
      </button>
      {cleared && (
        <p role="status">
          Demo signups, notes and bingo ticks have been cleared from this
          browser.
        </p>
      )}
    </div>
  );
}
