import { ArrowRight } from "lucide-react";
import content from "../data/content";

export default function Contact() {
  const { profile } = content;

  return (
    <section id="contact" className="border-t border-line bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl sm:text-5xl">Get in touch</h2>
        <p className="mt-6 text-lg text-muted">
          I'm open to entry-level Java and backend roles. The quickest way to reach me is by email.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all font-serif text-2xl underline decoration-accent decoration-2 underline-offset-8 sm:text-3xl"
        >
          {profile.email}
        </a>
        <div className="mt-10">
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-6 py-3 font-semibold"
          >
            Download Resume <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}