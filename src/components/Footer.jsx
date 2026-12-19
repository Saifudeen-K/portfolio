import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import content from "../data/content";

const real = (v) => v && !v.includes("TODO");

export default function Footer() {
  const { profile, nav, projects } = content;
  const socials = [
    { label: "GitHub", href: profile.github, Icon: FaGithub },
    { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
    { label: "Email", href: real(profile.email) ? `mailto:${profile.email}` : "", Icon: MdEmail },
  ].filter((s) => real(s.href));

  const columns = [
    { title: "Navigate", links: nav.map((n) => ({ label: n.label, href: `#${n.id}` })) },
    { title: "Projects", links: projects.map((p) => ({ label: p.title, href: "#projects" })) },
    {
      title: "Elsewhere",
      links: [
        { label: "GitHub", href: profile.github },
        { label: "LinkedIn", href: profile.linkedin },
      ].filter((l) => real(l.href)),
    },
    {
      title: "Contact",
      links: [
        real(profile.email) && { label: profile.email, href: `mailto:${profile.email}` },
        { label: "Download Resume", href: profile.resume },
      ].filter(Boolean),
    },
  ];

  return (
    <footer id="contact">
      <div className="bg-linear-to-r from-accent-dark via-accent to-accent-dark">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10">
          <p className="font-serif text-3xl text-white">{profile.name}</p>
          <div className="flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/70 text-xl text-white hover:bg-white/15"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title} className="border-l border-line pl-6">
              <h2 className="font-serif text-2xl">{col.title}</h2>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="font-medium hover:text-accent">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}