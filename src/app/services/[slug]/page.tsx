import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, serviceDetails, slug } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

const find = (s: string) => services.find((x) => slug(x.title) === s);

export function generateStaticParams() {
  return services.map((x) => ({ slug: slug(x.title) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug: s } = await params;
  const svc = find(s);
  if (!svc) return {};
  return {
    title: `${svc.title} Services | Tecnofyre`,
    description: serviceDetails[svc.title]?.intro ?? svc.body,
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug: s } = await params;
  const svc = find(s);
  if (!svc) notFound();
  const d = serviceDetails[svc.title];

  return (
    <main className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-10">
      <Link href="/services" className="text-[13px] text-wine underline-offset-4 hover:underline">← All services</Link>

      <p className="mt-8 text-[12px] uppercase tracking-wide text-muted">
        Service{svc.tag ? ` · ${svc.tag}` : ""}
      </p>
      <h1 className="h-display mt-3 text-[clamp(36px,5vw,64px)]">{svc.title}</h1>
      <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-ink/80">{d?.intro ?? svc.body}</p>

      {d && (
        <>
          <section className="mt-12">
            <h2 className="text-[22px] tracking-tight">What&apos;s included</h2>
            <ul className="mt-4 space-y-2">
              {d.deliverables.map((x) => (
                <li key={x} className="flex items-center gap-3 text-[16px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-wine" />{x}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-[22px] tracking-tight">Tools we use</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {d.stack.map((x) => (
                <span key={x} className="rounded-full border border-ink/15 px-4 py-2 text-[13px]">{x}</span>
              ))}
            </div>
          </section>
        </>
      )}

      <Link href="/contact" className="mt-14 inline-block rounded-full bg-wine px-7 py-3.5 text-[15px] font-medium text-white">
        Talk to us about {svc.title}
      </Link>
    </main>
  );
}