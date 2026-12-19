import content from "../data/content";

const real = (url) => url && !url.includes("TODO");

function TextLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
    >
      {children}
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-t border-line px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl sm:text-5xl">Projects</h2>
        <div className="mt-12">
          {content.projects.map((p) => (
            <article key={p.title} className="grid gap-6 border-t border-line py-10 md:grid-cols-12">
              <h3 className="font-serif text-3xl md:col-span-4">{p.title}</h3>
              <div className="md:col-span-8">
                <p className="text-lg">{p.description}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm font-medium text-accent">{p.tech.join(" · ")}</p>
                <div className="mt-5 flex gap-6">
                  {real(p.github) && <TextLink href={p.github}>GitHub</TextLink>}
                  {real(p.live) && <TextLink href={p.live}>Live demo</TextLink>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}