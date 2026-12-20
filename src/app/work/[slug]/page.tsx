import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cases, slug } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

const find = (s: string) => cases.find((c) => slug(c.title) === s);

export function generateStaticParams() {
  return cases.map((c) => ({ slug: slug(c.title) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug: s } = await params;
  const c = find(s);
  if (!c) return {};
  return {
    title: `${c.title} for ${c.niche} | Tecnofyre`,
    description: c.summary,
  };
}

export default async function CasePage({ params }: Params) {
  const { slug: s } = await params;
  const c = find(s);
  if (!c) notFound();

  return (
    <main className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-10">
      <Link href="/work" className="text-[13px] text-wine underline-offset-4 hover:underline">← All work</Link>

      <p className="mt-8 text-[12px] uppercase tracking-wide text-muted">
        {c.concept ? "Concept project" : "Case study"} · {c.niche}
      </p>
      <h1 className="h-display mt-3 text-[clamp(36px,5vw,64px)]">{c.title}</h1>
      {c.summary && <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-ink/80">{c.summary}</p>}

      {c.concept && (
        <p className="mt-6 rounded-xl bg-white p-4 text-[13px] text-muted">
          This is a Tecnofyre concept, not a delivered client project. The figures below are targets, not achieved results.
        </p>
      )}

      {c.problem && (
        <section className="mt-12">
          <h2 className="text-[22px] tracking-tight">The problem</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-ink/80">{c.problem}</p>
        </section>
      )}

      {c.plan && (
        <section className="mt-10">
          <h2 className="text-[22px] tracking-tight">What we would build</h2>
          <ul className="mt-4 space-y-2">
            {c.plan.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[16px]">
                <span className="h-1.5 w-1.5 rounded-full bg-wine" />{p}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-[22px] tracking-tight">{c.concept ? "Target results" : "Results"}</h2>
        <div className="mt-5 grid grid-cols-2 gap-6 sm:max-w-[420px]">
          {c.results.map((r) => (
            <div key={r.label}>
              <p className="text-[40px] font-semibold leading-none tracking-tight text-wine">{r.value}</p>
              <p className="mt-2 text-[13px] text-muted">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Link href="/contact" className="mt-14 inline-block rounded-full bg-wine px-7 py-3.5 text-[15px] font-medium text-white">
        Build something like this
      </Link>
    </main>
  );
}