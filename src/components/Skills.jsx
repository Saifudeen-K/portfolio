import content from "../data/content";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl sm:text-5xl">Skills</h2>
        <div className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(content.skills).map(([group, items]) => (
            <div key={group} className="border-l border-line pl-6">
              <h3 className="font-serif text-2xl">{group}</h3>
              <ul className="mt-4 space-y-2 text-muted">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}