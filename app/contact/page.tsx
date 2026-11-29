import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms";
import { Spark } from "@/components/doodles";
export const metadata: Metadata = { title: "Say hello" };
export default function Contact() {
  return (
    <section className="container contact-page">
      <div>
        <span className="handwritten">A little hello goes a long way.</span>
        <h1>
          What’s on
          <br />
          <span>your mind?</span>
        </h1>
        <p>
          A question about a story, a classroom activity or a future project?
          Grown-ups can leave a note here.
        </p>
        <Spark />
        <p>
          Looking for something to try today?
          <br />
          <Link href="/grown-ups/" className="text-link">
            The activity sheets are ready.
          </Link>
        </p>
      </div>
      <div className="contact-card">
        <ContactForm />
      </div>
    </section>
  );
}
