const items = ["Python", "Machine Learning", "Data Analytics", "RAG", "LLMs", "Full-Stack", "FastAPI", "React", "Automation", "PyTorch"];

function Row({ outline = false, reverse = false }: { outline?: boolean; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="flex overflow-hidden" aria-hidden="true">
      <div className={`flex shrink-0 items-center gap-8 pr-8 ${reverse ? "marquee-track-rev" : "marquee-track"}`}>
        {list.map((item, i) => (
          <span key={i} className={`whitespace-nowrap text-4xl font-black uppercase tracking-tight sm:text-6xl ${outline ? "text-outline" : "text-white"}`}>
            {item} <span className="text-teal-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Core skills" className="border-y border-teal-400/20 py-6">
      <p className="sr-only">{items.join(", ")}</p>
      <Row />
      <div className="mt-2"><Row outline reverse /></div>
    </section>
  );
}
