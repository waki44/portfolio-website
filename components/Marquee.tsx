const items = ["Python", "Machine Learning", "Data Analytics", "RAG", "LLMs", "Full-Stack", "FastAPI", "React", "Automation", "PyTorch"];

function Row({ outline = false, reverse = false }: { outline?: boolean; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="flex overflow-hidden" aria-hidden="true">
      <div className={`flex shrink-0 items-center gap-8 pr-8 ${reverse ? "marquee-track-rev" : "marquee-track"}`}>
        {list.map((item, i) => (
          <span
            key={i}
            className={`whitespace-nowrap text-4xl font-black uppercase tracking-tight sm:text-6xl ${
              outline ? "text-outline" : "text-black"
            }`}
          >
            {item} <span className={outline ? "text-teal-400" : "text-zinc-800"}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label="Core skills" className="relative overflow-hidden bg-black py-10">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="-rotate-1 scale-[1.02] bg-teal-400 py-4 shadow-[0_20px_60px_rgba(45,212,191,0.25)]">
        <Row />
      </div>
      <div className="mt-5 opacity-90">
        <Row outline reverse />
      </div>
    </section>
  );
}
