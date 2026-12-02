import { Star, ExternalLink, ShieldCheck } from "lucide-react";

export const TRUSTPILOT_URL = "https://it.trustpilot.com/review/capitancloud.it";
const REVIEWS = 11;

const TP_GREEN = "bg-[oklch(0.68_0.17_160)]";

export function TpStars({ size = "h-5 w-5" }: { size?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label="5 stelle su 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`${TP_GREEN} inline-flex items-center justify-center p-0.5`}>
          <Star className={`${size} fill-current text-white`} />
        </span>
      ))}
    </span>
  );
}

export function TrustpilotStrip() {
  return (
    <a
      href={TRUSTPILOT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block border-y border-black/5 bg-white px-4 py-4 transition hover:bg-secondary"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-brand-ink">
        <span className="font-display text-lg font-extrabold">Eccellente</span>
        <TpStars size="h-4 w-4" />
        <span className="text-sm sm:text-base">
          <strong>{REVIEWS} recensioni su {REVIEWS} a 5 stelle</strong> su{" "}
          <strong>Trustpilot</strong>
        </span>
      </div>
    </a>
  );
}

export function TrustpilotSection() {
  return (
    <section className="bg-white px-4 py-20 text-brand-ink">
      <div className="mx-auto max-w-5xl rounded-3xl border border-black/5 bg-secondary p-8 text-center shadow-xl sm:p-14">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">
          Lo dicono gli studenti, non noi
        </p>
        <div className="flex justify-center">
          <TpStars size="h-8 w-8 sm:h-10 sm:w-10" />
        </div>
        <h2 className="mt-6 font-display text-3xl font-extrabold sm:text-5xl">
          {REVIEWS} recensioni. <span className="text-brand-blue">Tutte a 5 stelle.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-brand-ink/75">
          Su Trustpilot le recensioni le scrivono le persone, liberamente. Non si possono
          comprare né nascondere. Nessuno ha dato meno di 5 stelle: e non è poco.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ["5/5", "il voto di ogni recensione"],
            [String(REVIEWS), "studenti che hanno recensito"],
            ["0", "recensioni sotto le 5 stelle"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="font-display text-4xl font-extrabold text-brand-blue">{n}</p>
              <p className="mt-1 text-sm text-brand-ink/70">{l}</p>
            </div>
          ))}
        </div>
        <a
          href={TRUSTPILOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-ink px-6 py-3 font-bold text-white transition hover:brightness-125"
        >
          Leggi le recensioni su Trustpilot <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

export function TrustpilotBadge() {
  return (
    <a
      href={TRUSTPILOT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-brand-ink/80 hover:text-brand-ink"
    >
      <ShieldCheck className="h-4 w-4 text-brand-blue" />
      <TpStars size="h-3.5 w-3.5" />
      <span>
        <strong>{REVIEWS} recensioni a 5 stelle</strong> su Trustpilot
      </span>
    </a>
  );
}
