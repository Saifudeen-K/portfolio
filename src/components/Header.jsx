import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import content from "../data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { profile, nav } = content;

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="h-1.5 bg-accent" />
      <div className="border-b border-line">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="font-serif text-2xl font-semibold tracking-tight">
            {profile.name}
          </a>
          <div className="flex items-center gap-3">
            <a
              href={profile.resume}
              download
              className="hidden items-center gap-2 rounded-full bg-accent-soft px-5 py-2.5 text-sm font-semibold sm:inline-flex"
            >
              Download Resume <ArrowRight size={16} />
            </a>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-panel"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Main" className="border-t border-line bg-white">
            <ul className="mx-auto max-w-6xl px-6 py-2">
              {nav.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-serif text-2xl last:border-0 hover:text-accent"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}