import type { Metadata } from "next";
import { ClearData } from "@/components/forms";
export const metadata: Metadata = { title: "Privacy & demo data" };
export default function Privacy() {
  return (
    <article className="container privacy-page">
      <span className="handwritten">A note for the grown-ups.</span>
      <h1>
        The small print.
        <br />
        <span>In ordinary words.</span>
      </h1>
      <p>
        This is an original Chapterform portfolio. Jamie Bloom and all six books
        are fictional. The reading previews, playroom and printable activities
        are sample resources made for this website.
      </p>
      <h2>No child details needed.</h2>
      <p>
        The playroom asks for no name, age, email or account. The story starter
        stays on the current page unless you download its text. Reading bingo
        saves only the IDs of the squares you have ticked in this browser.
      </p>
      <h2>Grown-up forms.</h2>
      <p>
        The signup and contact forms are addressed to grown-ups. In demo mode,
        entries are stored only in this browser. No email is sent and no real
        author is contacted. Please use the fields for adult contact details.
      </p>
      <h2>An optional database.</h2>
      <p>
        The supplied source can record signups and notes in a Supabase project
        configured by the site owner. This does not send emails. Before using
        this for a real author, connect the appropriate email service and update
        this notice for that actual setup.
      </p>
      <h2>Downloads and scripts.</h2>
      <p>
        Activity sheets are ordinary PDF downloads. Fonts and images are bundled
        with the website. No advertising or analytics scripts have been added.
      </p>
      <ClearData />
    </article>
  );
}
