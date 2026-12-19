import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: { absolute: `${project.seoTitle} | Syed Waqar Raza Zaidi` },
    description: project.seoDescription,
    keywords: [project.name, ...project.technologies, "Syed Waqar Raza Zaidi", "Waqar Zaidi", "AI Engineer Islamabad"],
    authors: [{ name: "Syed Waqar Raza Zaidi", url: "https://syedwaqarraza.vercel.app" }],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.seoTitle,
      description: project.seoDescription,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [{ url: project.image, alt: `${project.name} — project by Syed Waqar Raza Zaidi` }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.seoDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const siteUrl = "https://syedwaqarraza.vercel.app";
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Syed Waqar Raza Zaidi", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: `${siteUrl}/projects/${project.slug}` },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: project.name,
        description: project.seoDescription,
        url: `${siteUrl}/projects/${project.slug}`,
        image: `${siteUrl}${project.image}`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        author: { "@id": `${siteUrl}/#person` },
        creator: { "@id": `${siteUrl}/#person` },
        keywords: project.technologies.join(", "),
        ...(project.github ? { codeRepository: project.github } : {}),
      },
    ],
  };

  return (
    <article className="relative mx-auto max-w-6xl 2xl:max-w-[1400px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link
        href="/#projects"
        className="glass-pill relative inline-flex items-center rounded-full px-5 py-2.5 text-sm font-bold text-teal-200 transition hover:border-teal-300/50 focus-visible:outline-2 focus-visible:outline-teal-400"
      >
        ← Back to projects
      </Link>

      <header className="relative mt-12">
        <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-7xl">{project.name}<span aria-hidden="true" className="text-teal-400">.</span></h1>
        <p className="mt-5 text-base font-bold uppercase tracking-wide text-teal-300 sm:text-lg">{project.tagline}</p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-300">{project.description}</p>
      </header>

      <div className="glass-card relative mt-12 aspect-[2/1] overflow-hidden rounded-[2rem]">
        <Image
          src={project.image}
          alt={`${project.name} — project thumbnail`}
          fill
          sizes="(max-width: 1024px) 100vw, (min-width: 1536px) 1336px, 896px"
          quality={90}
          className="object-cover"
          priority
        />
      </div>

      {project.gallery ? (
        <div className="mt-8 flex gap-4 overflow-x-auto pb-2" aria-label="App screenshots">
          {project.gallery.map((src) => (
            <div key={src} className="glass-card relative h-80 w-[156px] shrink-0 overflow-hidden rounded-[1.5rem]">
              <Image src={src} alt={`${project.name} — app screenshot`} fill sizes="156px" quality={90} className="object-cover object-top" />
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-teal-400 px-7 py-3.5 text-sm font-bold text-black transition hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            {project.githubNote ? project.githubNote : "View on GitHub"}
          </a>
        ) : null}
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-pill inline-flex items-center rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:border-teal-300/50 hover:text-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            View live demo
          </a>
        ) : null}
        {!project.github && !project.demo ? (
          <p className="text-sm text-zinc-400">No public repository or live demo link provided for this project yet.</p>
        ) : null}
      </div>
      {project.github && project.githubNote ? (
        <p className="mt-3 text-sm text-zinc-400">
          Note: an exact repository URL was not provided — the button above links to the GitHub profile.
        </p>
      ) : null}

      <section aria-labelledby="project-problem" className="glass-card relative mt-8 rounded-[2rem] p-7 sm:p-10">
        <h2 id="project-problem" className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          The problem
        </h2>
        <p className="mt-3 leading-relaxed text-zinc-300">{project.problem}</p>
      </section>

      <section aria-labelledby="project-contribution" className="glass-card relative mt-8 rounded-[2rem] p-7 sm:p-10">
        <h2 id="project-contribution" className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          My contribution
        </h2>
        <p className="mt-3 leading-relaxed text-zinc-300">{project.contribution}</p>
      </section>

      {project.caseStudy ? (
        <section aria-labelledby="project-case-study" className="glass-card relative mt-8 rounded-[2rem] p-7 sm:p-10">
          <h2 id="project-case-study" className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Case study
          </h2>
          {project.caseStudy.map((part) => (
            <div key={part.heading} className="mt-6">
              <h3 className="text-xl font-black tracking-tight text-white">{part.heading}</h3>
              <p className="mt-2 leading-relaxed text-zinc-300">{part.body}</p>
            </div>
          ))}
        </section>
      ) : null}

      <section aria-labelledby="project-features" className="glass-card relative mt-8 rounded-[2rem] p-7 sm:p-10">
        <h2 id="project-features" className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          Key features
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-zinc-300">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="project-tech" className="glass-card relative mt-8 rounded-[2rem] p-7 sm:p-10">
        <h2 id="project-tech" className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          Technologies
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="glass-pill rounded-full px-4 py-2 text-sm font-semibold text-zinc-100"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
