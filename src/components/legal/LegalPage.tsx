import type { ReactNode } from "react";
import { LEGAL } from "../../data/legal";
import FadeSection from "../Fadesection";

export function LegalPage({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <FadeSection>
        <h1 className="font-serif text-4xl tracking-wide text-brand-gold md:text-5xl">{title}</h1>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-brand-muted-gold">
          Last updated {LEGAL.lastUpdated}
        </p>
        {intro && <p className="mt-6 font-sans text-base leading-relaxed text-brand-text-secondary">{intro}</p>}
      </FadeSection>
      <div className="mt-10 space-y-10">{children}</div>
    </div>
  );
}

export function Sec({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-xl tracking-wide text-brand-text md:text-2xl">{title}</h2>
      <div className="space-y-3 font-sans text-[15px] leading-relaxed text-brand-text-secondary [&_a]:text-brand-gold [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-brand-text">
        {children}
      </div>
    </section>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded border border-brand-gold/15">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-brand-gold/5 font-mono text-[11px] uppercase tracking-wider text-brand-muted-gold">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-gold/10">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="px-3 py-2 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
