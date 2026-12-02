import { TrustpilotStrip, TrustpilotSection, TrustpilotBadge } from "@/components/Trustpilot";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CookieBanner } from "@/components/CookieBanner";
import eugenioPhoto from "@/assets/eugenio-fontana.png";
import capitanLogo from "@/assets/capitan-cloud-logo.png";
import {
  Sparkles,
  ArrowRight,
  Play,
  Check,
  X,
  GitBranch,
  Container,
  Cloud,
  Workflow,
  Boxes,
  Activity,
  ShieldCheck,
  Lock,
  Gauge,
  Wallet,
  Users,
  Star,
  MessageCircle,
  ChevronDown,
  Briefcase,
  MessagesSquare,
  FileCheck2,
  Building2,
  Linkedin,
  ListChecks,
  UserRound,
  RefreshCw,
  BadgeCheck,
  Ticket,
  FolderCheck,
  Terminal,
  Network,
  Code2,
  MonitorCog,
  Layers,
  Menu,
} from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diventa Cloud Engineer in 90 Giorni — Capitan Cloud" },
      {
        name: "description",
        content:
          "Diventa Cloud Engineer in 90 giorni con Capitan Cloud: percorso completo, 2 certificazioni AWS e Protocollo Subito Assunto!™. 297€ una tantum.",
      },
      { property: "og:title", content: "Diventa Cloud Engineer in 90 Giorni — Capitan Cloud" },
      { property: "og:description", content: "Percorso completo con due certificazioni AWS, otto percorsi integrativi e preparazione al colloquio." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://capitancloud.it/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://capitancloud.it/" }],
  }),
  component: VslPage,
});

const CHECKOUT_URL = "https://studenti.accademiadelcloud.it/p/payment-page";
const QUIZ_URL = "https://quiz.capitancloud.it";
const FULL_PRICE = "997€";
const PRICE = "297€";
const WHATSAPP_NUMBER = "393293624394";
const WHATSAPP_MESSAGE =
  'Ciao Eugenio, ho visto la pagina del corso "Diventa Cloud Engineer in 90 Giorni" e vorrei qualche chiarimento prima di iscrivermi.';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="placeholder-note">✎ {children}</span>;
}

function VslPage() {
  useEffect(() => {
    // Se la pagina viene aperta con un hash residuo (es. #checkout), pulisci e scrolla in cima.
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      window.scrollTo(0, 0);
    }
  }, []);
  return (
    <main className="bg-white text-brand-ink font-sans overflow-x-hidden">
      <Nav />
      <Hero />
      <TrustpilotStrip />
      <QuizBanner />
      <AttentionBlock />
      <InterestOpening />
      <StoryBlock />
      <Comparison />
      <Objections />
      <SocialProof />
      <TrustpilotSection />
      <Reveal />
      <PathOverview />
      <Curriculum />
      <Certifications />
      <ProtocolloSubitoAssunto />
      <PercorsiIntegrativi />
      <ProgrammaPdf />
      <PricingCTA />
      <Vision />
      <FAQ />
      <PostScriptum />
      <Footer />
      <CookieBanner />
    </main>
  );
}

/* ---------- TOP BAR ---------- */
function DiscordBar() {
  return (
    <div className="w-full bg-brand-indigo text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 py-2.5 text-sm sm:flex-row sm:text-base">
        <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.5} />
        <p className="text-center font-semibold">
          🎉 Unisciti GRATIS al canale Discord di Capitan Cloud!
        </p>
        <span className="hidden rounded-full bg-white/15 px-3 py-1 text-xs font-semibold sm:inline-flex">
          <Users className="mr-1.5 inline h-3.5 w-3.5" /> 1500+ membri
        </span>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold uppercase tracking-wide transition hover:bg-white/25"
        >
          ⚡ Entra ora <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <a href="#top" className="font-display text-2xl font-extrabold text-brand-blue">
          Capitan Cloud
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          <a href="#top" className="font-semibold text-brand-blue">
            Home
          </a>
          <a href="#curriculum" className="font-semibold text-brand-ink/80 hover:text-brand-blue">
            Il Percorso
          </a>
          <a href="#faq" className="font-semibold text-brand-ink/80 hover:text-brand-blue">
            FAQ
          </a>
          <Link to="/blog" className="font-semibold text-brand-ink/80 hover:text-brand-blue">
            Blog
          </Link>
          <a
            href="https://superprogrammatore.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-bold text-white shadow-md transition hover:bg-brand-blue/90"
          >
            <Sparkles className="h-4 w-4" />
            <span>Diventa un Programmatore con l'AI</span>
            <span className="rounded-full bg-brand-yellow px-2 py-0.5 text-xs font-extrabold text-brand-ink">
              97 EUR
            </span>
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {/* Main CTA — desktop only */}
          <a
            href="#checkout"
            className="gradient-cta shadow-cta hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 sm:inline-flex"
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden lg:inline">Inizia ora — {PRICE}</span>
            <span className="lg:hidden">Inizia</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-brand-ink transition hover:bg-black/5 lg:hidden"
            aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-t border-black/5 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-semibold text-brand-blue hover:bg-black/5"
            >
              Home
            </a>
            <a
              href="#curriculum"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-semibold text-brand-ink/80 hover:bg-black/5 hover:text-brand-blue"
            >
              Il Percorso
            </a>
            <a
              href="#faq"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-semibold text-brand-ink/80 hover:bg-black/5 hover:text-brand-blue"
            >
              FAQ
            </a>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-semibold text-brand-ink/80 hover:bg-black/5 hover:text-brand-blue"
            >
              Blog
            </Link>
            <a
              href="https://superprogrammatore.it/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-4 py-3 text-center text-sm font-bold text-white shadow-md transition hover:bg-brand-blue/90"
            >
              <Sparkles className="h-4 w-4" />
              <span>Diventa un Programmatore con l'AI</span>
              <span className="rounded-full bg-brand-yellow px-2 py-0.5 text-xs font-extrabold text-brand-ink">
                97 EUR
              </span>
            </a>
            <a
              href="#checkout"
              onClick={() => setMobileOpen(false)}
              className="gradient-cta shadow-cta inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-bold text-white transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              <span>Inizia ora — {PRICE}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="gradient-hero relative overflow-hidden px-4 pb-24 pt-16 text-white">
      {/* Bubbles */}
      <div className="bubble h-40 w-40 left-[8%] top-24 opacity-60" />
      <div className="bubble h-24 w-24 right-[12%] top-40 opacity-50" />
      <div className="bubble h-56 w-56 -right-10 bottom-10 opacity-40" />
      <div className="bubble h-16 w-16 left-[40%] bottom-24 opacity-50" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mb-4 flex justify-center">
          <img
            src={capitanLogo}
            alt="Logo Capitan Cloud"
            className="h-40 w-auto drop-shadow-2xl sm:h-48"
          />
        </div>

        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur">
          <Sparkles className="h-4 w-4 text-brand-yellow" /> Nuovo percorso 2026 · Posti limitati
        </p>

        <h1 className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl md:text-7xl">
          Diventa Cloud Engineer{" "}
          <span className="gradient-yellow-text">in 90 giorni.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold text-white/90 sm:text-2xl">
          Da zero, senza laurea, anche se oggi fai tutt'altro.
        </p>

        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
          Un unico programma, pensato e guidato da{" "}
          <strong>Eugenio Fontana (Capitan Cloud)</strong>, che ha già formato oltre{" "}
          <strong>100.000 studenti</strong>.
        </p>

        {/* Cosa contiene il percorso — card */}
        <div className="mx-auto mt-8 max-w-4xl rounded-3xl border border-white/20 bg-white/10 p-6 text-left backdrop-blur-md sm:p-8">
          <p className="mb-5 text-center text-sm font-bold uppercase tracking-[0.15em] text-brand-yellow">
            Cosa trovi dentro
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow font-display text-lg font-extrabold text-brand-ink">
                1
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-extrabold text-white">Percorso centrale</p>
                <p className="text-sm text-white/75">Da zero a Cloud Engineer, passo dopo passo.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow font-display text-lg font-extrabold text-brand-ink">
                2
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-extrabold text-white">Certificazioni AWS</p>
                <p className="text-sm text-white/75">Preparazione completa a CLF-C02 e SAA-C03.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow font-display text-lg font-extrabold text-brand-ink">
                8
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-extrabold text-white">Percorsi integrativi</p>
                <p className="text-sm text-white/75">
                  Gli strumenti che le aziende usano davvero sul campo.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-gradient-to-br from-brand-orange/30 to-brand-pink/30 p-4 ring-1 ring-white/20">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-orange">
                <Briefcase className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-extrabold text-white">
                  Protocollo Subito Assunto!™
                </p>
                <p className="text-sm text-white/85">
                  Il metodo che ti segue passo passo fino al colloquio.
                </p>
              </div>
            </div>
          </div>
        </div>




        {/* VSL video */}
        <div className="mx-auto mt-12 aspect-video w-full max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-brand-blue-deep/60 shadow-2xl backdrop-blur">
          <iframe
            src="https://www.youtube.com/embed/gN3bYPYuiz4"
            title="Diventa Cloud Engineer in 90 Giorni"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full"
          />
        </div>

        <a
          href="#checkout"
          className="gradient-cta shadow-cta mx-auto mt-10 inline-flex w-full max-w-2xl items-center justify-center gap-3 rounded-2xl px-8 py-5 text-base font-bold uppercase tracking-wide text-white transition hover:brightness-110 sm:text-lg"
        >
          <Sparkles className="h-5 w-5" />
          Voglio iniziare — Diventa Cloud Engineer ({PRICE})
        </a>
        <p className="mt-4 text-sm text-white/70">
          Pagamento sicuro · Accesso immediato
        </p>
      </div>
    </section>
  );
}


/* ---------- QUIZ GRATUITO ---------- */
function QuizBanner() {
  return (
    <section className="bg-white px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border-2 border-brand-blue/10 bg-gradient-to-br from-brand-blue/5 via-white to-brand-blue/5 p-8 shadow-xl sm:p-12">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-yellow/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-blue/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
                <ListChecks className="h-4 w-4" />
                Quiz gratuito · 2 minuti
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-brand-ink sm:text-4xl">
                Non sei sicuro che il Cloud faccia per te?{" "}
                <span className="text-brand-blue">Scoprilo in 2 minuti.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-ink/70 sm:text-lg">
                Prima di investire un euro, fai il quiz gratuito: <strong>9 domande</strong> per
                capire se hai la predisposizione giusta per una professione tecnica nel Cloud e se
                questo percorso è davvero adatto a te.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-brand-ink/80">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-blue" /> 9 domande mirate
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-blue" /> Risultato immediato
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brand-blue" /> 100% gratuito, nessuna carta
                </span>
              </div>
            </div>

            <div className="flex flex-col items-stretch gap-3 lg:items-end">
              <a
                href={QUIZ_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-blue/30 transition hover:brightness-110 sm:text-lg"
              >
                Fai il quiz gratuito
                <ArrowRight className="h-5 w-5" />
              </a>
              <p className="text-center text-xs text-brand-ink/50 lg:text-right">
                Ti bastano 2 minuti · Nessuna registrazione
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- ATTENZIONE ---------- */
function AttentionBlock() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">
          Per chi ha già un lavoro ma non ha trovato ancora il coraggio di mollarlo
        </p>
        <h2 className="font-display text-3xl font-extrabold leading-tight text-brand-ink sm:text-5xl">
          C'è un lavoro che paga bene, si può fare anche da remoto e cerca disperatamente persone come te —{" "}
          <span className="text-brand-blue">
            anche senza laurea, anche se inizi da zero a 30 o 40 o addirittura 50 anni.
          </span>
        </h2>
        <p className="mt-6 text-xl font-semibold text-brand-ink/70">
          Il problema è uno solo: quasi nessuno sa che esiste.
        </p>
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border-2 border-brand-blue/10 bg-secondary p-6 text-left text-base leading-relaxed sm:p-8 sm:text-lg">
          <p>
            Non è vendita porta a porta. Non è un'app da inventare. Non è roba super complessa solo
            per laureati in informatica. È una <strong>professione concreta e richiestissima</strong>, che migliaia
            di persone normali stanno imparando da adulte per cambiare vita. Tra poco ti dico
            esattamente qual è — ma prima lascia che ti spieghi perché te ne sto parlando proprio a
            te.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- INTERESSE — apertura ---------- */
function InterestOpening() {
  return (
    <section className="relative bg-gradient-to-b from-secondary to-white px-4 py-24">
      <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-brand-ink/85 sm:text-xl">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">
          Voglio partire da una sensazione, non da una promessa.
        </h2>
        <p>
          È <strong>domenica sera</strong>. La giornata non è ancora finita, ma dentro è già lunedì. Lo
          senti quel peso nello stomaco, perché sai già com'è domani: la stessa sveglia, la stessa
          strada, le stesse facce, le stesse ore che non passano mai.
        </p>
        <p>
          E la cosa peggiore non è nemmeno che il lavoro ti faccia schifo.{" "}
          <strong>È che è fermo.</strong> Lo stipendio è quello, e quello resta. Di crescere non se
          ne parla. E se provi a immaginarti tra cinque anni, vedi esattamente questo — solo con
          un po' più di stanchezza addosso.
        </p>
        <p>
          Ogni tanto il pensiero arriva lo stesso. Quello che scacci subito, perché "tanto è
          inutile": <em>vorrei cambiare</em>. Ma cambiare per fare cosa? Non ho una laurea che
          vale, non ho un'arte tra le mani, e non ho più vent'anni. Le occasioni belle capitano
          agli altri.
        </p>
        <p>
          E poi succede una cosa che ti resta dentro. Incontri qualcuno — un ex compagno di
          scuola, un conoscente, uno che fino a ieri era nella tua identica situazione — e scopri
          che ha cambiato vita. <strong>Lavora in un bell'ufficio elegante. Guadagna bene. Sembra perfino sereno.</strong>{" "}
          E mentre annuisci e fai i complimenti, dentro ti chiedi una cosa sola:
        </p>
        <p className="border-l-4 border-brand-yellow bg-brand-yellow/10 py-4 pl-6 pr-4 text-xl font-semibold italic text-brand-ink">
          "Come diavolo ha fatto? Cos'ha lui che io non ho?"
        </p>
        <p className="text-xl font-semibold text-brand-blue">
          Non ha niente di più di te. Ha solo trovato una porta che tu non sai ancora che esiste. E
          oggi voglio mostrartela.
        </p>
      </div>
    </section>
  );
}

/* ---------- STORIA ---------- */
function StoryBlock() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="relative rounded-3xl border-2 border-dashed border-brand-yellow/60 bg-brand-yellow/5 p-8 pt-24 sm:p-12 sm:pt-28">
          {/* Foto autore */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-light p-1.5 shadow-xl ring-4 ring-white">
              <div className="h-28 w-28 overflow-hidden rounded-full sm:h-32 sm:w-32">
                <img
                  src={eugenioPhoto}
                  alt="Eugenio Fontana — Capitan Cloud"
                  className="h-full w-full scale-[1.75] object-cover object-[50%_38%]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <p className="mb-4 text-center text-sm font-bold uppercase tracking-widest text-brand-yellow-deep sm:text-left">
            La mia storia
          </p>
          <h2 className="mb-6 text-center font-display text-3xl font-extrabold text-brand-ink sm:text-left sm:text-4xl">
            Ti dico subito una cosa scomoda.
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-brand-ink/85">
            <p>
              Io non sono partito dal punto in cui sei tu adesso. Non ti racconterò che ho mollato
              un lavoro che odiavo per reinventarmi da zero.
            </p>
            <p>
              Quello che ho fatto, negli ultimi 10 anni, è un'altra cosa — e per te forse conta di
              più: ho accompagnato <strong>oltre 100.000 persone</strong> attraverso quella porta.
              Persone che il primo giorno mi dicevano quasi tutte la stessa frase:{" "}
              <em>"ormai è tardi per me, quelli bravi hanno iniziato a vent'anni."</em>
            </p>
            <p>
              Guardandole cambiare strada ho capito una cosa semplice: in questo settore non
              contano l'età che hai, i voti che avevi a scuola o la famiglia da cui vieni. Conta
              una cosa sola — <strong>quello che sai dimostrare</strong>. Le aziende cercano
              persone e non le trovano. Non ti chiedono da dove parti. Ti chiedono:{" "}
              <em>"sai fare questo? Dimostramelo."</em>
            </p>
            <p>
              E ti assicuro una cosa:{" "}
              <strong>
                chi ce l'ha fatta non era più sveglio di te. Aveva solo trovato la porta giusta
              </strong>{" "}
              — e qualcuno che gliela indicava. Quel qualcuno, adesso, posso essere io.
            </p>
          </div>
          <div className="mt-8 flex justify-center sm:justify-start">
            <a
              href="https://eugeniofontana.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-blue/30 bg-white px-5 py-2.5 text-sm font-bold text-brand-blue transition hover:border-brand-blue hover:bg-brand-blue hover:text-white"
            >
              Vuoi saperne di più su di me?
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- COMPARAZIONE ---------- */
function Comparison() {
  const options = [
    {
      title: "Cambiare azienda",
      desc: "Cambi le facce, ma non cambia niente: stesso ruolo, stesso tetto di stipendio, stessa noia dopo sei mesi.",
      bad: true,
    },
    {
      title: "Tornare a studiare",
      desc: "Anni di tempo e di soldi, e spesso un titolo che sul mercato vale poco. Esci con un pezzo di carta, non con un mestiere richiesto.",
      bad: true,
    },
    {
      title: "Metterti in proprio",
      desc: "Rischio alto, soldi da investire, zero garanzie. Per la maggior parte delle persone non è un'opzione realistica.",
      bad: true,
    },
    {
      title: "La quarta via",
      desc: "Imparare una competenza molto richiesta, in pochi mesi, da casa, che ti rende assumibile in un settore affamato di persone. Senza laurea. Senza capitale.",
      bad: false,
    },
  ];
  return (
    <section className="bg-secondary px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2 className="font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            Le tre vie d'uscita che <span className="text-brand-blue">non funzionano</span>
          </h2>
          <p className="mt-4 text-lg text-brand-ink/70">
            E la quarta — quella che quasi nessuno conosce.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {options.map((o) => (
            <div
              key={o.title}
              className={
                o.bad
                  ? "rounded-2xl border border-brand-ink/10 bg-white p-6"
                  : "gradient-cta relative overflow-hidden rounded-2xl p-6 text-white shadow-cta"
              }
            >
              <div
                className={
                  o.bad
                    ? "mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-ink/10 text-brand-ink/60"
                    : "mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/25 text-white"
                }
              >
                {o.bad ? <X className="h-5 w-5" /> : <Check className="h-5 w-5" strokeWidth={3} />}
              </div>
              <h3 className="mb-2 font-display text-xl font-extrabold">{o.title}</h3>
              <p className={o.bad ? "text-sm text-brand-ink/70" : "text-sm text-white/95"}>
                {o.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- OBIEZIONI ---------- */
function Objections() {
  const items = [
    {
      q: "\"Io e il computer non andiamo d'accordo.\"",
      a: "Non serve essere un mago del computer. Se sai usare uno smartphone, mandare un'email e seguire istruzioni passo-passo, hai già le basi. Tutto il resto si impara nell'ordine giusto.",
    },
    {
      q: "\"Sono troppo grande, ho 30 o 40 anni.\"",
      a: "È esattamente il contrario. Qui contano affidabilità, maturità, voglia di imparare — tutte cose che a vent'anni non si hanno. Persone che cambiano vita a 35, 40, 45 anni entrano in questo settore ogni giorno. L'età è un vantaggio.",
    },
    {
      q: "\"Senza laurea non mi prenderà nessuno.\"",
      a: "Qui la laurea non è il biglietto d'ingresso. Lo è dimostrare di saper fare la cosa. È uno dei pochi mondi in cui una persona motivata che parte da zero batte un laureato che non sa applicare niente.",
    },
  ];
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-14 text-center font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
          Le 3 scuse che ti tengono fermo.{" "}
          <span className="text-brand-blue">Togliamocele di mezzo.</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <div
              key={i}
              className="rounded-2xl border-2 border-brand-blue/10 bg-secondary p-8 transition hover:border-brand-blue/40"
            >
              <p className="mb-4 font-display text-lg font-bold text-brand-blue">{it.q}</p>
              <p className="text-base leading-relaxed text-brand-ink/80">{it.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROVA SOCIALE ---------- */
function SocialProof() {
  return (
    <section className="gradient-hero relative overflow-hidden px-4 py-24 text-white">
      <div className="bubble h-32 w-32 left-[10%] top-10 opacity-40" />
      <div className="bubble h-40 w-40 right-[8%] bottom-16 opacity-40" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-yellow">
            La community di Capitan Cloud
          </p>
          <h2 className="font-display text-4xl font-extrabold sm:text-6xl">
            Oltre <span className="gradient-yellow-text">100.000 persone</span> formate
          </h2>
          <p className="mt-4 text-lg text-white/85">
            Molte partite da zero, proprio come te.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Alessandro R.",
              meta: "41, Napoli · Ex impiegato amministrativo → DevOps Junior",
              quote:
                "A 41 anni pensavo fosse tardi. La parte su Docker e Kubernetes mi ha spaventato all'inizio, poi è diventata la cosa che mi ha distinto agli occhi del recruiter. Assunto in una software house a sei mesi dall'inizio.",
            },
            {
              name: "Francesca E.",
              meta: "31, Roma · Ex receptionist d'hotel → Certificata SAA, in fase di colloqui",
              quote:
                "Non sono ancora assunta, ma sono passata dal mandare CV nel vuoto al ricevere chiamate. Due colloqui questa settimana. La differenza è il LinkedIn rifatto: prima non mi trovava nessuno.",
            },
            {
              name: "Davide C.",
              meta: "29, Milano · Ex perito elettronico in produzione → Cloud Engineer",
              quote:
                "Avevo basi tecniche ma zero cloud. Il percorso mi ha dato il binario: sapevo ogni giorno cosa fare. Mi ha tolto la dispersione, che era il mio vero problema. Oggi gestisco infrastrutture AWS in azienda.",
            },
            {
              name: "Piero R.",
              meta: "25, Firenze · Neolaureato in lingue → Junior Cloud Practitioner in stage",
              quote:
                "Laurea inutile sul mercato del lavoro, lo dico io. In 90 giorni avevo due certificazioni che la mia triennale non mi aveva dato in tre anni. Sono entrato in stage retribuito, con prospettiva di assunzione.",
            },
            {
              name: "Chiara G.",
              meta: "33, Verona · Ex grafica freelance → Cloud Engineer freelance",
              quote:
                "Venivo dalla partita IVA e ci sono rimasta, ma cambiando mestiere. Ho preso la SAA e ho iniziato a prendere progetti cloud per piccole aziende. Fatturo più del doppio di prima.",
            },
            {
              name: "Valentino C.",
              meta: "36, Palermo · Ex insegnante precaria → Cloud Engineer",
              quote:
                "Anni di supplenze senza stabilità. Volevo un mestiere che mi assumessero davvero. Le certificazioni AWS sono state la prima cosa 'oggettiva' che potevo mettere su un CV. Assunto in remoto da un'azienda del nord.",
            },
            {
              name: "Martina B.",
              meta: "32, Padova · Ex estetista con attività propria → in riconversione, certificata CCP",
              quote:
                "Ho chiuso il salone dopo il covid. Ho ripreso da capo. Ho la Cloud Practitioner e sto finendo la SAA. Non sono ancora assunta, ma per la prima volta ho un percorso davanti, non un punto interrogativo.",
            },
            {
              name: "Roberto M.",
              meta: "39, Ancona · Ex agente immobiliare → Cloud Support Specialist",
              quote:
                "Vendite a provvigione, zero certezze. Cercavo uno stipendio fisso e una competenza vera. La struttura a step è ciò che mi serviva: io di mio mi disperdo, qui avevo un solo passo da fare ogni giorno.",
            },
            {
              name: "Giuseppe C.",
              meta: "47, Catania · Ex piccolo imprenditore → certificato SAA, primi colloqui",
              quote:
                "Avevo un'attività che non è sopravvissuta. Ripartire a 47 anni faceva paura. Ho le due certificazioni e sto facendo i primi colloqui. Non vedo ancora il lieto fine, ma sono di nuovo in partita.",
            },
          ].map((t) => (
            <div key={t.name} className="flex flex-col rounded-2xl bg-white/10 p-6 backdrop-blur">
              <div className="mb-3 flex gap-1 text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-brand-yellow" />
                ))}
              </div>
              <p className="mb-4 flex-1 text-base leading-relaxed text-white/95">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-white/15 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/25 text-sm font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-white/70">{t.meta}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-base text-white/80 sm:text-lg">
            Vuoi leggerne altre? Ne trovi molte di più qui:
          </p>
          <a
            href="https://recensioni.capitancloud.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20 sm:text-base"
          >
            Leggi tutte le recensioni
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- REVEAL ---------- */
function Reveal() {
  const points = [
    {
      title: "Un lavoro del futuro, già qui",
      desc: "Le aziende ne hanno un bisogno enorme e fanno fatica a trovare persone. Tradotto: stipendi alti e possibilità reale di lavorare da casa.",
    },
    {
      title: "Non è programmazione",
      desc: "Non passi le giornate a scrivere codice. È più simile a costruire e mettere in ordine: logica, soluzioni, problemi da risolvere.",
    },
    {
      title: "Si impara da zero, da adulti",
      desc: "Con il percorso giusto, in circa 90 giorni puoi diventare una figura che le aziende prendono sul serio.",
    },
  ];
  return (
    <section className="bg-white px-4 py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-brand-blue">
          Adesso posso dirti qual è questo lavoro
        </p>
        <h2 className="font-display text-5xl font-extrabold leading-none text-brand-ink sm:text-8xl">
          Si chiama <br />
          <span className="gradient-yellow-text">Cloud Engineer.</span>
        </h2>
        <p className="mx-auto mt-10 max-w-3xl text-lg leading-relaxed text-brand-ink/80 sm:text-xl">
          Oggi quasi tutte le aziende del mondo tengono i loro dati, i loro siti e i loro
          programmi <em>"nel cloud"</em>: cioè su computer potentissimi a cui si accede via
          internet — quelli di <strong>Amazon (AWS), Microsoft Azure, Google Cloud</strong>.
          Qualcuno deve costruire, sistemare e far funzionare questi sistemi. Quel qualcuno è il{" "}
          <strong>Cloud Engineer</strong>.
        </p>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {points.map((p, i) => (
            <div
              key={p.title}
              className="rounded-2xl border-2 border-brand-blue/10 bg-secondary p-8 text-left"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue text-xl font-extrabold text-white">
                {i + 1}
              </div>
              <h3 className="mb-3 font-display text-xl font-extrabold text-brand-ink">
                {p.title}
              </h3>
              <p className="text-base leading-relaxed text-brand-ink/75">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CURRICULUM ---------- */
function Curriculum() {
  const phases = [
    {
      name: "Fondamenta",
      days: "Giorni 1–10",
      dayShort: "1–10",
      length: 10,
      tag: "Si parte da zero",
      desc: "Basi di DevOps, Cloud e il tuo laboratorio pratico (Git, Docker, VM).",
      color: "from-sky-400 to-brand-blue",
    },
    {
      name: "AWS Cloud Practitioner",
      days: "Giorni 11–30",
      dayShort: "11–30",
      length: 20,
      tag: "1ª certificazione AWS",
      desc: "CLF-C02 — 15 giorni di teoria + 5 di simulazioni con il Protocollo Supera Esame!™.",
      color: "from-brand-blue to-indigo-600",
    },
    {
      name: "AWS Solutions Architect – Associate",
      days: "Giorni 31–85",
      dayShort: "31–85",
      length: 55,
      tag: "2ª certificazione AWS · la più richiesta",
      desc: "SAA-C03 — 40 giorni di teoria + 15 di simulazioni. La certificazione che pesa davvero sul mercato cloud.",
      color: "from-indigo-600 to-violet-600",
    },
    {
      name: "Verso il lavoro",
      days: "Giorni 86–90",
      dayShort: "86–90",
      length: 5,
      tag: "Protocollo Subito Assunto!™",
      desc: "Portfolio, CV, LinkedIn, colloquio simulato e strategia di candidatura.",
      color: "from-brand-orange to-brand-pink",
    },
  ];
  const totalDays = 90;
  const skills = [
    { icon: GitBranch, name: "Git & GitHub", desc: "Branch, merge, pull request, code review." },
    { icon: Container, name: "Docker & Container", desc: "Immagini, volumi, networking, Compose." },
    { icon: Cloud, name: "Terraform & IaC", desc: "Infrastruttura come codice su AWS." },
    { icon: Workflow, name: "CI/CD", desc: "Pipeline con GitHub Actions e AWS native." },
    { icon: Boxes, name: "Kubernetes", desc: "Pod, Deployment, Service, scaling, rollback." },
    { icon: Activity, name: "Monitoring", desc: "Prometheus, Grafana, ELK, alerting." },
    { icon: ShieldCheck, name: "DevSecOps", desc: "SAST/DAST, SonarQube, Snyk, Trivy." },
    { icon: Lock, name: "Cloud Security & IAM", desc: "Ruoli, policy, VPC, crittografia." },
    { icon: Gauge, name: "Reliability & Scaling", desc: "Alta disponibilità, Auto Scaling, SLA." },
    { icon: Wallet, name: "FinOps & Costi", desc: "Cost Explorer, budget, ottimizzazione." },
  ];
  return (
    <section id="curriculum" className="bg-secondary px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">
            Step 01 · Il percorso centrale
          </p>
          <h2 className="font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            Diventa Cloud Engineer{" "}
            <span className="gradient-yellow-text">in 90 giorni</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-ink/70">
            Un sistema con l'ordine esatto delle cose: cosa imparare, in che sequenza, fino al
            colloquio. Circa 2 ore al giorno.
          </p>
        </div>
        {/* 4 phases — visual timeline */}
        <div className="mb-16">
          {/* Proportional timeline bar (desktop) */}
          <div className="mb-8 hidden md:block">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-brand-ink/60">
              <span>Giorno 1</span>
              <span>Giorno 30</span>
              <span>Giorno 60</span>
              <span>Giorno 90 → Pronto al colloquio</span>
            </div>
            <div className="flex h-4 w-full overflow-hidden rounded-full border-2 border-brand-blue/10 bg-white shadow-inner">
              {phases.map((ph, i) => (
                <div
                  key={ph.name}
                  className={`relative bg-gradient-to-r ${ph.color} ${i > 0 ? "border-l-2 border-white" : ""}`}
                  style={{ width: `${(ph.length / totalDays) * 100}%` }}
                  title={`${ph.name} · ${ph.days}`}
                >
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-white/90">
                    {ph.length} gg
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Phase cards */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {phases.map((ph, i) => (
              <div
                key={ph.name}
                className="relative overflow-hidden rounded-2xl border-2 border-brand-blue/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-xl"
              >
                {/* colored top bar */}
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${ph.color}`} />

                {/* huge phase number */}
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink/50">
                      Fase 0{i + 1}
                    </p>
                    <p className={`bg-gradient-to-r ${ph.color} bg-clip-text font-display text-lg font-extrabold leading-none text-transparent sm:text-xl`}>
                      Giorni {ph.dayShort}
                    </p>
                  </div>
                  <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${ph.color} font-display text-lg font-black text-white shadow-md`}>
                    {i + 1}
                  </span>
                </div>

                {/* day count badge */}
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-blue/5 px-2.5 py-1 text-[11px] font-bold text-brand-blue">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-blue" />
                  {ph.length} giorni · {ph.tag}
                </div>

                <h3 className="mb-2 font-display text-base font-extrabold text-brand-ink sm:text-lg">
                  {ph.name}
                </h3>
                <p className="text-sm leading-relaxed text-brand-ink/70">{ph.desc}</p>
              </div>
            ))}
          </div>

          {/* Totale */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white/60 px-4 py-3 text-sm text-brand-ink/70">
            <span className="font-extrabold text-brand-ink">90 giorni totali</span>
            <span className="text-brand-ink/30">·</span>
            <span>2 certificazioni AWS ufficiali</span>
            <span className="text-brand-ink/30">·</span>
            <span>~2 ore al giorno</span>
          </div>
        </div>

        {/* Skills */}
        <h3 className="mb-6 text-center font-display text-2xl font-extrabold text-brand-ink sm:text-3xl">
          Cosa imparerai davvero — <span className="text-brand-blue">oltre 300 video e centinaia di laboratori</span>
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map((s) => (
            <div
              key={s.name}
              className="rounded-xl border border-brand-blue/10 bg-white p-5 transition hover:border-brand-blue/40 hover:shadow-md"
            >
              <s.icon className="mb-3 h-7 w-7 text-brand-blue" />
              <p className="font-display text-sm font-extrabold text-brand-ink">{s.name}</p>
              <p className="mt-1 text-xs leading-snug text-brand-ink/65">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Method */}
        <div className="mt-16 rounded-3xl bg-brand-blue-deep p-8 text-white sm:p-12">
          <div className="mb-8 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-yellow">
              Il metodo
            </p>
            <h3 className="font-display text-3xl font-extrabold sm:text-4xl">
              Protocollo Subito Assunto!™
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Competenze fondamentali",
                d: "Impari facendo, su un laboratorio reale, gli strumenti che un'azienda si aspetta tu sappia usare.",
              },
              {
                n: "02",
                t: "Certificazioni AWS ufficiali",
                d: "Trasformi ciò che sai in un titolo riconosciuto a livello mondiale — quello che i selezionatori cercano nel CV.",
              },
              {
                n: "03",
                t: "CV, portfolio e colloquio",
                d: "Prepari LinkedIn, portfolio, CV e ti alleni sul colloquio tecnico e comportamentale, con sessione 1-to-1.",
              },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-white/10 p-6 backdrop-blur">
                <span className="text-4xl font-extrabold text-brand-yellow">{s.n}</span>
                <h4 className="mt-2 font-display text-lg font-extrabold">{s.t}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ---------- PATH OVERVIEW (3 + 1) ---------- */
function PathOverview() {
  const steps = [
    {
      n: "01",
      tag: "Il cuore del percorso",
      title: "Percorso Centrale",
      desc: "Da zero a Cloud Engineer con 15 moduli passo-passo. Impari facendo: niente teoria astratta, solo esercizi pratici che ti portano fino ai temi più richiesti dalle aziende (server, sicurezza, gestione dei costi).",
      gradient: "from-brand-blue to-brand-blue/70",
      ring: "ring-brand-blue/20",
      badge: "bg-brand-blue/10 text-brand-blue",
    },
    {
      n: "02",
      tag: "I titoli ufficiali",
      title: "Certificazioni AWS",
      desc: "Prendi le 2 certificazioni AWS più richieste (CLF-C02 e SAA-C03). Ti guido io con video, simulazioni d'esame e un metodo — il Protocollo Supera Esame!™ — che ti dice quando sei davvero pronto per prenotare l'esame.",
      gradient: "from-brand-yellow to-brand-yellow-deep",
      ring: "ring-brand-yellow/30",
      badge: "bg-brand-yellow/15 text-brand-yellow-deep",
    },
    {
      n: "03",
      tag: "Dal corso al lavoro",
      title: "Protocollo Subito Assunto!™",
      desc: "Ti preparo alla parte più difficile: trovare lavoro davvero. CV, LinkedIn, portfolio da mostrare, colloqui simulati, lista di aziende italiane a cui candidarti e una call 1-to-1 con me per la tua strategia.",
      gradient: "from-brand-blue-light to-brand-blue",
      ring: "ring-brand-blue/20",
      badge: "bg-brand-blue/10 text-brand-blue",
    },
    {
      n: "+1",
      tag: "In regalo dentro il corso",
      title: "Percorsi Integrativi",
      desc: "8 percorsi extra completi e approfonditi per colmare le lacune di base (Linux, Python, Docker, reti…) senza dover cercare tutorial su YouTube. Se una parola non ti è chiara, qui trovi il video che te la spiega da zero.",
      gradient: "from-emerald-500 to-emerald-600",
      ring: "ring-emerald-500/20",
      badge: "bg-emerald-50 text-emerald-700",
    },
  ];
  return (
    <section className="bg-secondary px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">
            Un unico percorso. Tutto ciò che serve.
          </p>
          <h2 className="font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            Il percorso completo:{" "}
            <span className="gradient-yellow-text">3 step + 1 percorso integrativo</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-ink/70">
            Formazione, certificazioni, carriera e competenze: un sistema che tiene tutto insieme, in ordine.
          </p>
        </div>


        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className={`group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)] ring-1 ${s.ring} transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)]`}
            >
              {/* decorative gradient blob */}
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${s.gradient} opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
              />
              {/* top accent bar */}
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.gradient}`} />

              <div className="relative">
                <div
                  className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} font-display text-2xl font-extrabold text-white shadow-lg`}
                >
                  {s.n}
                </div>
                <span
                  className={`mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${s.badge}`}
                >
                  {s.tag}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-brand-ink">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink/75">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CERTIFICATIONS ---------- */
function Certifications() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-yellow-deep">
            Step 02 · Le certificazioni ufficiali
          </p>
          <h2 className="font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            Due certificazioni AWS.{" "}
            <span className="gradient-yellow-text">Un metodo per superarle.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-ink/70">
            Con il <strong>Protocollo Supera Esame!™</strong> arrivi all'esame preparato davvero:
            video corso completo, simulatore d'esame e validazione cert-ready 1-to-1.
          </p>
          <div className="mx-auto mt-6 max-w-2xl rounded-2xl border-2 border-brand-yellow/50 bg-brand-yellow/10 px-6 py-5">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-yellow-deep">
              ✅ Già incluso nel percorso — nessun acquisto extra
            </p>
            <p className="mt-2 text-base leading-relaxed text-brand-ink/80">
              Il <strong>Protocollo Supera Esame!™</strong> per le certificazioni{" "}
              <strong>Amazon AWS Cloud Practitioner</strong> e{" "}
              <strong>Amazon AWS Solutions Architect Associate</strong> è{" "}
              <strong>compreso nel prezzo del percorso</strong>: non devi acquistarlo
              separatamente. Vuoi vedere nel dettaglio come funziona?
            </p>
            <a
              href="https://certificazioni.capitancloud.it/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-yellow px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-brand-ink shadow-md shadow-brand-yellow/30 transition hover:brightness-105"
            >
              Scopri il Protocollo Supera Esame!™
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>


        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              n: "1",
              t: "Video Corso Completo",
              d: "Laboratori pratici, spiegazioni exam-focused, tutta la teoria che serve — nessun argomento lasciato a metà.",
            },
            {
              n: "2",
              t: "Simulatore d'Esame",
              d: "Mock test realistici, tempi reali, spiegazioni dettagliate su ogni risposta. Arrivi all'esame senza sorprese.",
            },
            {
              n: "3",
              t: "Validazione Cert-Ready",
              d: "Valutazione personale 1-to-1: quando sei davvero pronto ti diamo il via libera a prenotare l'esame.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border-2 border-brand-yellow/40 bg-brand-yellow/5 p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-ink font-extrabold">
                {s.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-brand-ink">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-brand-ink/75">
          {["Quiz", "Ebook", "Flashcard Anki", "Guide", "Whitepaper", "Risorse extra"].map((r) => (
            <span
              key={r}
              className="rounded-full border border-brand-yellow/50 bg-brand-yellow/10 px-4 py-1.5"
            >
              {r}
            </span>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-brand-ink/60">
          ⓘ Il costo degli esami AWS non è incluso (si pagano ad AWS). Ricevi un voucher del{" "}
          <strong>10% di sconto</strong> su ciascun esame.
        </p>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border-2 border-brand-blue/15 bg-brand-blue/5 p-6 text-center sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
            Ti interessa solo la certificazione?
          </p>
          <h3 className="mt-3 font-display text-xl font-extrabold text-brand-ink sm:text-2xl">
            Accedi al Protocollo Supera Esame!™ singolarmente
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-brand-ink/75 sm:text-base">
            Se non ti serve tutto il percorso da Cloud Engineer ma vuoi solo prepararti a una
            certificazione AWS, puoi acquistare il protocollo di preparazione esame separatamente.
          </p>
          <a
            href="https://certificazioni.capitancloud.it"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-brand-blue bg-white px-6 py-3 text-sm font-bold text-brand-blue transition hover:bg-brand-blue hover:text-white sm:text-base"
          >
            Scopri il protocollo certificazioni
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- PROTOCOLLO SUBITO ASSUNTO ---------- */
function ProtocolloSubitoAssunto() {
  const items = [
    {
      icon: FolderCheck,
      t: "Portfolio Blindato",
      d: "Progetti reali già pronti da mostrare: infrastrutture su AWS, pipeline CI/CD, deploy su Kubernetes. Non parole — evidenze.",
    },
    {
      icon: MessagesSquare,
      t: "Colloquio Simulator",
      d: "Simulazioni di colloquio tecnico e comportamentale con domande vere, per allenarti prima che conti davvero.",
    },
    {
      icon: FileCheck2,
      t: "AI Agent \"CV Check\"",
      d: "Il tuo CV analizzato da un agente AI addestrato sulle offerte Cloud reali: cosa manca, cosa cambiare, cosa togliere.",
    },
    {
      icon: Building2,
      t: "Database Aziende Italiane",
      d: "Lista aggiornata delle aziende italiane che assumono Cloud Engineer, con come candidarsi in modo mirato.",
    },
    {
      icon: Linkedin,
      t: "Profilo LinkedIn Perfetto",
      d: "Template, keyword e headline per farti trovare dai recruiter Cloud — non un profilo tra tanti.",
    },
    {
      icon: ListChecks,
      t: "Top 50 Domande Colloquio",
      d: "Le domande più frequenti nei colloqui Cloud/DevOps in Italia, con l'approccio giusto per rispondere.",
    },
    {
      icon: UserRound,
      t: "Sessione 1-to-1 con Capitan Cloud",
      d: "Una chiamata personale con Eugenio: revisione CV, LinkedIn, strategia di candidatura, dubbi tecnici.",
    },
    {
      icon: Briefcase,
      t: "Pronto per il Colloquio",
      d: "Checklist finale prima del giorno del colloquio: cosa ripassare, cosa portare, come gestire lo stress.",
    },
    {
      icon: RefreshCw,
      t: "Corso Sempre Aggiornato",
      d: "Il mondo Cloud cambia: aggiorniamo il corso in continuazione. L'accesso resta tuo, gli aggiornamenti anche.",
    },
    {
      icon: BadgeCheck,
      t: "Certificato Verificabile",
      d: "Certificato di completamento con URL verificabile — utile su LinkedIn e nei processi di selezione.",
    },
    {
      icon: Users,
      t: "Accesso alla Community",
      d: "Community privata di studenti e cloud engineer già assunti. Fai domande, condividi progressi, trovi opportunità.",
    },
    {
      icon: Ticket,
      t: "10% di Sconto Esami AWS",
      d: "Voucher ufficiale per pagare meno gli esami CLF-C02 e SAA-C03 direttamente ad AWS.",
    },
  ];
  return (
    <section className="bg-gradient-to-b from-brand-blue-deep to-brand-blue px-4 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-yellow">
            Step 03 · Dalla formazione al lavoro
          </p>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            Protocollo <span className="gradient-yellow-text">Subito Assunto!™</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-white/85">
            Studiare non basta. Serve un <strong>sistema concreto per farsi assumere</strong>:
            portfolio, CV, LinkedIn, colloqui, aziende, community e supporto diretto. Ecco tutto
            quello che è incluso.
          </p>
        </div>


        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.t}
              className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-brand-yellow/60 hover:bg-white/15"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow text-brand-ink">
                <it.icon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-lg font-extrabold">{it.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">{it.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-lg font-semibold text-brand-yellow">
          Non solo competenze. Un sistema concreto per farsi assumere.
        </p>
      </div>
    </section>
  );
}

/* ---------- PERCORSI INTEGRATIVI ---------- */
function PercorsiIntegrativi() {
  const modules = [
    { icon: Sparkles, t: "Claude Code", d: "Impari a farti aiutare dall'intelligenza artificiale nel lavoro di tutti i giorni: scrivi in metà tempo e con meno errori." },
    { icon: Network, t: "Networking", d: "Come 'parlano' tra loro i computer e internet. Serve perché nel Cloud tutto è connesso — se non sai come funziona, resti bloccato al primo problema." },
    { icon: Code2, t: "Python", d: "Il linguaggio più usato nel Cloud, spiegato da zero. Ti serve per automatizzare le cose noiose e farle fare al computer al posto tuo." },
    { icon: Terminal, t: "Linux & Bash", d: "Il sistema operativo su cui girano quasi tutti i server del mondo. Imparerai a dargli i comandi giusti, senza paura del 'terminale nero'." },
    { icon: MonitorCog, t: "Windows & PowerShell", d: "Tante aziende italiane usano ancora Windows Server: qui impari a gestirlo, così sei pronto anche per quelle realtà." },
    { icon: Container, t: "Docker", d: "Un modo semplice per 'impacchettare' un'applicazione e farla girare uguale ovunque. È lo standard di oggi — se lo sai, parti già avvantaggiato." },
    { icon: Boxes, t: "Kubernetes", d: "Quando le applicazioni diventano grandi, serve chi le sappia orchestrare. Qui impari a farlo — ed è una delle competenze più pagate del settore." },
    { icon: Layers, t: "Terraform", d: "Invece di cliccare mille volte nella dashboard AWS, scrivi il tuo Cloud in un file. Più veloce, più ordinato, super richiesto dalle aziende." },
  ];
  return (
    <section className="bg-secondary px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">
            +1 · Le competenze fondamentali
          </p>
          <h2 className="font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
            Percorsi <span className="text-brand-blue">Integrativi</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-brand-ink/70">
            8 percorsi extra inclusi nel prezzo — le competenze trasversali che fanno la
            differenza fra un candidato qualsiasi e un <strong>Cloud Engineer pronto al lavoro</strong>.
          </p>
        </div>


        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <div
              key={m.t}
              className="rounded-2xl border-2 border-brand-blue/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                <m.icon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-base font-extrabold text-brand-ink">{m.t}</h3>
              <p className="mt-1.5 text-sm leading-snug text-brand-ink/70">{m.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-base font-semibold text-brand-ink/80">
          8 percorsi · Competenze reali · <span className="text-brand-blue">Preparazione completa</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- PROGRAMMA PDF DOWNLOAD ---------- */
function ProgrammaPdf() {
  return (
    <section className="bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-brand-blue/15 bg-white p-6 shadow-xl sm:p-10">
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-blue/10 blur-2xl" />
          <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-brand-orange/10 blur-2xl" />
          <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-indigo-600 text-white shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M4 6a2 2 0 012-2h7l5 5v9a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">Vuoi saperne di più?</p>
              <h3 className="font-display text-xl font-extrabold text-brand-ink sm:text-2xl">
                Scarica il programma dettagliato in PDF
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
                Tutti i moduli, giorno per giorno, con obiettivi, strumenti e output pratici.
                Perfetto se vuoi valutare con calma prima di iscriverti.
              </p>
            </div>
            <a
              href="https://drive.google.com/file/d/1P8owvK39IpGZuUTXbZo91zq49newELkG/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-pink px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
              </svg>
              Scarica il PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- PRICING + GUARANTEE + CTA ---------- */
function PricingCTA() {
  return (
    <section id="checkout" className="gradient-hero relative overflow-hidden px-4 py-24 text-white">
      <div className="bubble h-48 w-48 -left-10 top-10 opacity-40" />
      <div className="bubble h-40 w-40 right-[5%] bottom-10 opacity-40" />
      <div className="relative mx-auto max-w-3xl">
        <div className="rounded-3xl bg-white p-8 text-brand-ink shadow-2xl sm:p-12">
          <div className="text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">
              Diventa Cloud Engineer in 90 Giorni
            </p>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Il percorso completo + 2 certificazioni AWS + Protocollo Subito Assunto!™
            </h2>
            <div className="my-6 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-orange">
                <Sparkles className="h-3.5 w-3.5" />
                Promo lancio · Tempo limitato
              </span>
            </div>
            <div className="mb-2 flex items-center justify-center gap-3">
              <span className="font-display text-3xl font-bold text-brand-ink/40 line-through decoration-brand-orange/70 decoration-[3px]">
                {FULL_PRICE}
              </span>
              <span className="rounded-md bg-brand-orange px-2 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white">
                −70%
              </span>
            </div>
            <div className="flex items-end justify-center gap-2">
              <span className="font-display text-7xl font-extrabold text-brand-blue sm:text-8xl">
                {PRICE}
              </span>
              <span className="pb-3 text-lg text-brand-ink/60">una tantum</span>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-4 py-1.5 text-sm font-bold text-brand-blue">
              <Wallet className="h-4 w-4" />
              Oppure in 3 comode rate da 99€/mese
            </p>
            <div><TrustpilotBadge /></div>
            <p className="mt-4 text-sm font-semibold text-brand-orange">
              Prezzo di lancio riservato ai primi iscritti — poi torna a {FULL_PRICE}.
            </p>
            <p className="mt-2 text-sm text-brand-ink/70">
              Accesso incluso, contenuti aggiornati nel tempo.
            </p>

            <a
              href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer"
              className="gradient-cta shadow-cta mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl px-8 py-5 text-base font-bold uppercase tracking-wide text-white transition hover:brightness-110 sm:text-lg"
            >
              <Sparkles className="h-5 w-5" />
              Accedi al percorso — {PRICE}
            </a>

            <p className="mt-4 text-xs text-brand-ink/60">
              Pagamento sicuro · Accesso immediato
            </p>

            <div className="mt-6 rounded-2xl border-2 border-[#25D366]/30 bg-[#25D366]/5 p-5">
              <p className="mb-3 text-sm font-semibold text-brand-ink">
                Hai dubbi se fa per te? Scrivimi direttamente su WhatsApp.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-md shadow-[#25D366]/30 transition hover:brightness-110"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Scrivimi su WhatsApp
              </a>
              <p className="mt-3 text-xs font-semibold text-brand-ink/70">
                Ti risponde <span className="text-brand-blue">personalmente Eugenio</span> — niente
                venditori, niente call center. Di solito rispondo entro poche ore.
              </p>
            </div>
          </div>


          {/* Guarantee */}
          <div className="mt-10 rounded-2xl border-2 border-brand-yellow/40 bg-brand-yellow/10 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-ink">
                <ShieldCheck className="h-7 w-7" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-brand-ink">
                  Garanzia "Il rischio me lo prendo io"
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">
                  Se in <strong>90 giorni</strong> completi al 100% il percorso centrale, i
                  percorsi di certificazione e tutti i percorsi integrativi — quindi hai
                  visionato tutte le lezioni — e <strong>non superi la certificazione
                  AWS Cloud Practitioner (CLF-C02) per due volte</strong> (fornendo la prova
                  ufficiale di entrambi gli esiti negativi), ti rimborso l'intero importo.
                  <br />
                  <span className="mt-2 block text-xs opacity-70">
                    La garanzia premia chi fa sul serio: tu ci metti il lavoro, io mi prendo
                    il rischio del risultato.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- VISION ---------- */
function Vision() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-8 font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
          Immagina la prossima <span className="text-brand-blue">domenica sera</span>.
        </h2>
        <div className="space-y-5 text-lg leading-relaxed text-brand-ink/85 sm:text-xl">
          <p>
            Ma diversa. <strong>Non più quel peso.</strong> Perché sai che stai costruendo
            qualcosa. Perché ogni giorno ti avvicini a un lavoro che paga di più, che ti permette
            di lavorare in azienda dentro un comodo ufficio o da casa, di cui andare fiero.
          </p>
          <p>
            Immagina la sera in cui dici a chi ami: <em>"ho trovato la mia strada. Cambio vita."</em>{" "}
            La faccia di chi pensava fosse troppo tardi per te. La prima busta paga che vale il
            doppio di adesso.
          </p>
          <p className="pt-4 font-display text-2xl font-extrabold text-brand-blue">
            Quel "te" di oggi che la domenica sera ci sta male — tra 90 giorni può essere solo un
            ricordo.
          </p>
        </div>
        <a
          href="#checkout"
          className="gradient-cta shadow-cta mt-10 inline-flex items-center gap-3 rounded-2xl px-8 py-5 text-base font-bold uppercase tracking-wide text-white transition hover:brightness-110 sm:text-lg"
        >
          <Sparkles className="h-5 w-5" />
          Inizia ora — {PRICE}
        </a>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const faqs = [
    {
      q: "Mi garantite il lavoro?",
      a: "No, e diffida di chi lo promette. Ti diamo tutto ciò che serve per diventare un candidato credibile: competenze pratiche, due certificazioni AWS, un portfolio reale e un metodo per candidarti. Il resto dipende dal tuo impegno — ma parti con un vantaggio enorme.",
      highlight: true,
    },
    {
      q: "Il costo degli esami è incluso nel prezzo?",
      a: "No. Il prezzo copre il percorso completo, i corsi e tutti i materiali. Gli esami di certificazione si pagano separatamente ad AWS, ma ricevi un voucher con il 10% di sconto su ciascuno. In totale, il costo per sostenere entrambi gli esami non supera i 150 euro: un prezzo super vantaggioso per due certificazioni di questo valore.",
      highlightYellow: true,
    },
    {
      q: "Come funziona la garanzia rimborso?",
      a: "Per avere diritto al rimborso devi rispettare 3 condizioni, tutte verificabili: 1) guardare per intero (100%) ogni singolo video del percorso centrale, dei due percorsi di certificazione AWS e degli 8 percorsi integrativi, entro 90 giorni dall'acquisto; 2) sostenere l'esame ufficiale AWS Cloud Practitioner almeno due volte; 3) non superare l'esame in nessuno dei due tentativi, fornendo la prova ufficiale dei due esiti negativi. Se tutte e tre le condizioni sono soddisfatte, ti rimborso l'intero importo.",
      highlightPurple: true,
    },
    {
      q: "Devo saper programmare?",
      a: "No. Il percorso parte dalle basi assolute. Vedrai un po' di codice, ma il Cloud Engineering non è sviluppo software: si tratta di configurare, automatizzare e mettere in sicurezza infrastrutture.",
    },
    {
      q: "Serve una laurea o un titolo tecnico?",
      a: "No. Contano le competenze pratiche e le certificazioni ufficiali, non il pezzo di carta. È uno dei motivi per cui questo settore è così accessibile a chi cambia carriera.",
    },
    {
      q: "Non ho tempo, lavoro tutto il giorno.",
      a: "Il percorso è pensato per chi ha già una vita: bastano circa 2 ore al giorno, con i tuoi tempi. Nessuna scadenza imposta, l'accesso resta tuo.",
    },
    {
      q: "E se non ci capisco niente?",
      a: "Si parte dal vero zero, con supporto e community. Non resti mai bloccato da solo davanti a un dubbio o a un errore.",
    },
    {
      q: "Funziona davvero o è l'ennesima promessa?",
      a: "Per questo c'è la garanzia: il rischio me lo prendo io, non tu. Se segui il metodo e non ottieni risultati, ti rimborso.",
    },
    {
      q: "Perché pagare, se su internet c'è tutto gratis?",
      a: "Su internet c'è tutto, ma in disordine: è proprio quello che ti ha bloccato finora. Qui paghi l'ordine giusto e il tempo che risparmi — mesi, non giorni.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-secondary px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-brand-ink sm:text-5xl">
          Domande <span className="text-brand-blue">frequenti</span>
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOrange = f.highlight;
            const isYellow = f.highlightYellow;
            const isPurple = f.highlightPurple;
            const isHl = isOrange || isYellow || isPurple;
            return (
              <div
                key={i}
                className={
                  isOrange
                    ? "overflow-hidden rounded-2xl border-2 border-brand-orange bg-gradient-to-br from-brand-orange/10 to-brand-pink/10 shadow-lg shadow-brand-orange/20 ring-2 ring-brand-orange/30"
                    : isYellow
                      ? "overflow-hidden rounded-2xl border-2 border-brand-yellow bg-gradient-to-br from-brand-yellow/15 to-brand-yellow/5 shadow-lg shadow-brand-yellow/20 ring-2 ring-brand-yellow/40"
                      : isPurple
                        ? "overflow-hidden rounded-2xl border-2 border-violet-500 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/5 shadow-lg shadow-violet-500/20 ring-2 ring-violet-500/40"
                        : "overflow-hidden rounded-2xl border-2 border-brand-blue/10 bg-white"
                }
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition ${
                    isOrange
                      ? "hover:bg-brand-orange/10"
                      : isYellow
                        ? "hover:bg-brand-yellow/10"
                        : isPurple
                          ? "hover:bg-violet-500/10"
                          : "hover:bg-brand-blue/5"
                  }`}
                >
                  <span
                    className={`font-display font-extrabold text-brand-ink ${
                      isHl ? "flex items-center gap-2 text-lg sm:text-xl" : "text-base sm:text-lg"
                    }`}
                  >
                    {isOrange && (
                      <span className="inline-flex shrink-0 items-center rounded-full bg-brand-orange px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Importante
                      </span>
                    )}
                    {isYellow && (
                      <span className="inline-flex shrink-0 items-center rounded-full bg-brand-yellow px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-ink">
                        Importante
                      </span>
                    )}
                    {isPurple && (
                      <span className="inline-flex shrink-0 items-center rounded-full bg-violet-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Garanzia
                      </span>
                    )}
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform ${
                      isOrange
                        ? "text-brand-orange"
                        : isYellow
                          ? "text-brand-ink"
                          : isPurple
                            ? "text-violet-600"
                            : "text-brand-blue"
                    } ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                {open === i && (
                  <div
                    className={`border-t px-6 py-5 text-base leading-relaxed text-brand-ink/80 ${
                      isOrange
                        ? "border-brand-orange/30"
                        : isYellow
                          ? "border-brand-yellow/40"
                          : isPurple
                            ? "border-violet-500/40"
                            : "border-brand-blue/10"
                    }`}
                  >
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- P.S. ---------- */
function PostScriptum() {
  return (
    <section className="bg-white px-4 py-24">
      <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-brand-ink/85">
        <p>
          <strong className="font-display text-brand-blue">P.S.</strong> Oggi hai scoperto che
          esiste una via d'uscita reale dal lavoro che ti pesa. La maggior parte delle persone,
          arrivata fin qui, chiude la pagina e torna alla vita di prima — non perché non può, ma
          perché non decide. Tu sei arrivato in fondo: una parte di te ha già capito che si può.
          <strong> Ascoltala.</strong>{" "}
          <a
            href="#checkout"
            className="font-bold text-brand-blue underline decoration-brand-yellow decoration-2 underline-offset-4"
          >
            👉 Inizia ora
          </a>
          .
        </p>
        <p>
          <strong className="font-display text-brand-blue">P.P.S.</strong>{" "}
          Questa è un'<strong>offerta di lancio</strong> con <strong>posti limitati</strong>: appena
          esauriti, il prezzo tornerà al listino pieno di <strong>{FULL_PRICE}</strong>. Se stai
          leggendo e il prezzo è ancora <strong>{PRICE}</strong>, sei ancora in tempo — ma non per molto.
        </p>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="bg-brand-ink px-4 py-10 text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm sm:flex-row">
        <p className="font-display text-lg font-extrabold text-white">Capitan Cloud</p>
        <p>© {new Date().getFullYear()} Capitan Cloud — Eugenio Fontana. Tutti i diritti riservati.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/blog" className="hover:text-white">
            Blog
          </Link>
          <Link to="/privacy" className="hover:text-white">
            Privacy
          </Link>
          <Link to="/cookie-policy" className="hover:text-white">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
