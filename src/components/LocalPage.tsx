import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import logo from "./logo.png";

export type LocalContent = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { h: string; p: string }[];
  bullets: string[];
  faq: { q: string; a: string }[];
  waText: string;
};

export default function LocalPage({ c }: { c: LocalContent }) {
  const wa = `https://wa.me/5571997284970?text=${encodeURIComponent(c.waText)}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="min-h-screen bg-ink text-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-5 md:px-10">
        <Link href="/" aria-label="Anilox Design — página inicial" className="shrink-0">
          <Image src={logo} alt="Anilox Design & Publicidade" className="logo-white h-8 w-auto object-contain sm:h-9" />
        </Link>
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className="btn h-12 w-12 shrink-0 bg-paper text-anilox hover:bg-mist md:hidden">
          <MessageCircle className="h-5 w-5" />
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn hidden shrink-0 bg-paper px-6 py-3 text-sm text-anilox hover:bg-mist md:inline-flex">
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </header>
      <main className="mx-auto max-w-[1200px] px-5 pb-24 md:px-10">
        <Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[.25em] text-paper/60 hover:text-paper">
          <ArrowLeft className="h-4 w-4" /> Voltar
        </Link>
        <p className="eyebrow mt-14 text-lilac">{c.eyebrow}</p>
        <h1 className="display-xl mt-6 max-w-5xl text-[11vw] leading-[1.0] sm:text-6xl lg:text-[76px]">{c.title}</h1>
        <p className="mt-8 max-w-3xl text-xl font-light leading-relaxed text-paper/90">{c.intro}</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-10 bg-vivid px-8 py-4 text-white hover:bg-anilox">
          Pedir análise gratuita <ArrowUpRight className="h-5 w-5" />
        </a>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.3fr_.7fr]">
          <div className="space-y-14">
            {c.sections.map((s) => (
              <section key={s.h}>
                <h2 className="display-xl text-3xl leading-tight lg:text-4xl">{s.h}</h2>
                <p className="mt-4 font-light leading-relaxed text-paper/85">{s.p}</p>
              </section>
            ))}
          </div>
          <aside className="h-fit rounded-3xl bg-paper p-8 text-anilox lg:sticky lg:top-24">
            <h2 className="display-xl text-2xl">Planos da Anilox</h2>
            <p className="mt-4 font-light"><strong>Básico — R$ 149,90/mês</strong><br />8 posts pro feed, 8 artes pra Stories, 8 fotos/mês postadas com legendas, postagens programadas, tráfego pago e relatório mensal simples.</p>
            <p className="mt-4 font-light"><strong>Profissional — R$ 199,00/mês</strong><br />Tudo do Básico + 2 Reels editados com IA, 1 carrossel, 12 fotos/mês com legenda e tratamento caprichado, textos de venda mais trabalhados, landing page com hospedagem gratuita e presença no Google.</p>
            <ul className="mt-6 space-y-2.5 font-light">
              {c.bullets.map((b) => <li key={b} className="flex gap-2.5"><Check className="mt-0.5 h-5 w-5 shrink-0 text-vivid" />{b}</li>)}
            </ul>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn mt-8 w-full bg-anilox px-7 py-4 text-paper hover:bg-vivid">Falar no WhatsApp</a>
            <p className="mt-4 text-sm text-anilox/70">Sem contrato longo. Verba de anúncios paga direto à Meta.</p>
          </aside>
        </div>

        <section className="mt-24">
          <h2 className="display-xl text-4xl lg:text-5xl">Dúvidas frequentes</h2>
          <div className="mt-10 divide-y divide-paper/15 border-y border-paper/15">
            {c.faq.map((f) => (
              <div key={f.q} className="py-7">
                <h3 className="font-display text-xl font-semibold lg:text-2xl">{f.q}</h3>
                <p className="mt-3 max-w-3xl font-light leading-relaxed text-paper/85">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-paper/15 px-5 py-10 md:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 text-sm text-paper/60">
          <p>© {new Date().getFullYear()} Anilox Design · Lauro de Freitas/BA · seg a sex, 8h às 17h</p>
          <p><a className="underline hover:text-paper" href="https://wa.me/5571997284970" target="_blank" rel="noopener noreferrer">(71) 99728-4970</a> · <a className="underline hover:text-paper" href="https://www.instagram.com/anilox_oficial/" target="_blank" rel="noopener noreferrer">@anilox_oficial</a></p>
        </div>
      </footer>
    </div>
  );
}
