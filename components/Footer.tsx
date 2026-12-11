import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{profile.name}</p>
          <p className="mt-1 text-sm text-zinc-300 dark:text-zinc-200">
            {profile.title} · {profile.location}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="text-zinc-600 transition hover:text-teal-400 focus-visible:outline-2 focus-visible:outline-teal-400 dark:text-zinc-200 dark:hover:text-teal-300"
              >
                Email
              </a>
            </li>
            {profile.github.map((g) => (
              <li key={g.url}>
                <a
                  href={g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 transition hover:text-teal-400 focus-visible:outline-2 focus-visible:outline-teal-400 dark:text-zinc-200 dark:hover:text-teal-300"
                >
                  {g.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/#projects"
                className="text-zinc-600 transition hover:text-teal-400 focus-visible:outline-2 focus-visible:outline-teal-400 dark:text-zinc-200 dark:hover:text-teal-300"
              >
                Projects
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div aria-hidden="true" className="overflow-hidden px-4 pb-2 pt-6 text-center">
        <p className="bg-gradient-to-b from-teal-200 via-teal-400 to-emerald-600 bg-clip-text text-[11vw] font-black leading-none tracking-tight text-transparent">WAQAR RAZA</p>
      </div>
      <div className="border-t border-zinc-200 py-4 dark:border-zinc-800">
        <p className="mx-auto max-w-6xl px-4 text-xs text-zinc-300 dark:text-zinc-300 sm:px-6 lg:px-8">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
