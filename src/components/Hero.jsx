import content from "../data/content";

export default function Hero() {
  const { profile } = content;

  return (
    <section id="home" className="bg-panel">
      <div className="mx-auto grid min-h-[70vh] max-w-6xl items-end gap-10 px-6 py-16 md:grid-cols-[1fr_auto] md:py-24">
        <div className="order-2 md:order-1">
          <h1 className="fade-up font-serif text-[clamp(3.25rem,9vw,7rem)] font-normal leading-[0.95] tracking-tight">
            {profile.name}
          </h1>
          <p className="fade-up fade-up-2 mt-6 text-lg sm:text-xl">{profile.title}</p>
        </div>
        <img
          src="/profile.jpg"
          alt={`Portrait of ${profile.name}`}
          width="460"
          height="460"
          className="fade-up order-1 aspect-square w-full max-w-72 object-cover md:order-2 md:max-w-md"
        />
      </div>
    </section>
  );
}