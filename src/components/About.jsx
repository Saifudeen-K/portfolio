import content from "../data/content";

export default function About() {
  const [lead, ...rest] = content.about;

  return (
    <section id="about" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-4xl font-about">
        <p className="text-2xl font-normal leading-[1.3] tracking-tight text-ink sm:text-[2rem]">
          {lead}
        </p>
        <div className="mt-10 space-y-6 text-[1.0625rem] leading-[1.8] text-ink">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}