import Link from "next/link";
import { profile } from "@/data/profile";

const linkClass =
  "glass-pill inline-flex rounded-full px-4 py-2 font-semibold text-zinc-200 transition hover:border-teal-300/50 hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-teal-400";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="relative mx-auto flex max-w-7xl 2xl:max-w-[1600px] flex-col gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-xl font-black tracking-tight text-white">{profile.name}</p>
          <p className="mt-1.5 text-sm font-medium text-zinc-400">
            {profile.displayTitle} · {profile.location}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-3 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                Email
              </a>
            </li>
            {profile.github.map((g) => (
              <li key={g.url}>
                <a href={g.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {g.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/#projects" className={linkClass}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/projects/billmind" className={linkClass}>
                BillMind
              </Link>
            </li>
            <li>
              <Link href="/projects/clockwrk-question-bot" className={linkClass}>
                Clockwrk Bot
              </Link>
            </li>
            <li>
              <Link href="/#contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/10 py-5">
        <p className="mx-auto max-w-7xl 2xl:max-w-[1600px] px-4 text-xs font-medium text-zinc-500 sm:px-6 lg:px-8">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
