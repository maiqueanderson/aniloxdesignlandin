"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowDown, ArrowUpRight, BarChart3, Check, Globe, Menu, MessageCircle,
  Palette, Plus, Rocket, Target, X,
} from "lucide-react";
import logo from "./logo.png";
import { FAQS } from "./faqs";

const WA = "https://wa.me/5571997284970";
const wa = (t: string) => `${WA}?text=${encodeURIComponent(t)}`;

const SERVICES = [
  { icon: Target, n: "01", title: "Tráfego pago", desc: "Campanhas no Meta Ads com segmentação por região e intenção de compra, para o anúncio aparecer para quem pode virar cliente — não para todo mundo.", tags: ["Meta Ads", "Geolocalização", "Remarketing"] },
  { icon: Palette, n: "02", title: "Design & copy", desc: "Artes e legendas pensadas para vender: design de alto padrão com texto que chama para o WhatsApp, não só para curtir.", tags: ["Feed & Stories", "Identidade visual", "Legendas que vendem"] },
  { icon: BarChart3, n: "03", title: "Métricas & otimização", desc: "Gestão amadora foca em curtidas. A gente acompanha custo por conversa, cliques e conversões — e ajusta toda semana.", tags: ["Relatório mensal", "CPC & CTR", "Ajuste contínuo"] },
  { icon: Globe, n: "04", title: "Sites & Google", desc: "Landing page rápida com hospedagem e presença no Google para quem procura seu negócio encontrar você — e chamar no WhatsApp.", tags: ["Landing page", "Hospedagem inclusa", "Google Meu Negócio"] },
];

const SEGMENTS = [
  { title: "Óticas & lojas", desc: "Armações, provador e oferta da semana com chamada direta para a loja.", hue: "from-[#7e22ce] to-[#36235a]" },
  { title: "Pousadas & sítios", desc: "Day use, hospedagem e eventos com reserva pelo WhatsApp.", hue: "from-[#7a5ea3] to-[#24123f]" },
  { title: "Restaurantes & delivery", desc: "Cardápio, promoções de dia fraco e pedido em um clique.", hue: "from-[#9b6dd6] to-[#4c1d95]" },
  { title: "Clínicas & serviços", desc: "Autoridade e agendamento: conteúdo que responde a dúvida do paciente.", hue: "from-[#5d4584] to-[#170a2b]" },
  { title: "Moda & varejo", desc: "Novidades, provador e atacado com constância toda semana.", hue: "from-[#a855f7] to-[#36235a]" },
];


const CLIENTS = [
  {
    name: "Sítio João de Barro",
    segment: "Espaço de lazer e eventos · Humildes, Feira de Santana/BA",
    stat: "17,5 mil",
    statLabel: "seguidores no Instagram",
    desc: "Day use, hospedagem e eventos com agenda disputada: conteúdo que enche o fim de semana e leva a reserva para o WhatsApp.",
    hue: "from-[#7a5ea3] to-[#24123f]",
    links: [{ handle: "@sitiojoaodebarrofsa", url: "https://www.instagram.com/sitiojoaodebarrofsa/" }],
  },
  {
    name: "Ótica da Fábrica + Ótica Luiza",
    segment: "Rede de óticas · 8 unidades no interior da Bahia",
    stat: "7,2 mil",
    statLabel: "seguidores somados nos 8 perfis",
    desc: "Uma operação só de conteúdo para oito lojas — São Gonçalo dos Campos, Cachoeira, Terra Nova, Amélia Rodrigues, Inhambupe, Nova Soure e Humildes — com a mesma arte e a legenda de cada cidade.",
    hue: "from-[#7e22ce] to-[#36235a]",
    links: [
      { handle: "@oticadafabrica.cachoeira", url: "https://www.instagram.com/oticadafabrica.cachoeira/" },
      { handle: "@oticadafabrica.inh", url: "https://www.instagram.com/oticadafabrica.inh/" },
      { handle: "@oticaluiza.humildes", url: "https://www.instagram.com/oticaluiza.humildes/" },
    ],
  },
  {
    name: "Algarobas Pousada e Park",
    segment: "Pousada e parque aquático · Iraquara, Chapada Diamantina/BA",
    stat: "4,3 mil",
    statLabel: "seguidores no Instagram",
    desc: "Conteúdo estático e legendas que vendem a experiência da Chapada e transformam seguidor em hóspede.",
    hue: "from-[#9b6dd6] to-[#4c1d95]",
    links: [{ handle: "@algarobaspark", url: "https://www.instagram.com/algarobaspark/" }],
  },
];

function Lines({ lines, className = "" }: { lines: React.ReactNode[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask"><span className="line-inner" data-line>{l}</span></span>
      ))}
    </span>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [headerDark, setHeaderDark] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }
    const ctx = gsap.context(() => {
      if (reduced) return;
      const mm = gsap.matchMedia();
      // Hero letters in
      gsap.fromTo("[data-hero-letter]", { yPercent: 115, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.15, ease: "power4.out", stagger: 0.07, delay: 0.15 });
      gsap.fromTo("[data-hero-fade]", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.75 });
      // Hero curtain: pin hero, next section slides over
      ScrollTrigger.create({ trigger: "[data-hero]", start: "top top", end: "+=85%", pin: true, pinSpacing: false });
      gsap.to("[data-hero-inner]", { scale: 0.94, opacity: 0.35, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "+=85%", scrub: 0.6 } });
      // Line reveals
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.fromTo(el.querySelectorAll("[data-line]"), { yPercent: 115 }, { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
      // Fade-ups
      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.fromTo(el, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      // Side slides with reverse
      gsap.utils.toArray<HTMLElement>("[data-slide-left]").forEach((el) => {
        gsap.fromTo(el, { x: -140, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-slide-right]").forEach((el) => {
        gsap.fromTo(el, { x: 140, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } });
      });
      // Typographic band scrub, opposite directions
      gsap.fromTo("[data-band-a]", { xPercent: 6 }, { xPercent: -14, ease: "none",
        scrollTrigger: { trigger: "[data-band]", start: "top bottom", end: "bottom top", scrub: 1.2 } });
      gsap.fromTo("[data-band-b]", { xPercent: -14 }, { xPercent: 6, ease: "none",
        scrollTrigger: { trigger: "[data-band]", start: "top bottom", end: "bottom top", scrub: 1.2 } });
      // Manifesto pills grow with scrub
      gsap.fromTo("[data-pill]", { scaleX: 0.55, opacity: 0.4 }, { scaleX: 1, opacity: 1, ease: "none", stagger: 0.15,
        scrollTrigger: { trigger: "[data-manifesto]", start: "top 75%", end: "top 25%", scrub: 0.8 } });
      mm.add("(min-width: 1024px)", () => {
        // Pinned vertical title while plans scroll
        ScrollTrigger.create({ trigger: "[data-planos]", start: "top top", end: "bottom bottom", pin: "[data-planos-title]", pinSpacing: false });
        // Horizontal drift of segment cards row
        gsap.to("[data-segments]", { xPercent: -18, ease: "none",
          scrollTrigger: { trigger: "[data-segmentos]", start: "top 70%", end: "bottom 30%", scrub: 1 } });
      });
      // Header theme per section
      gsap.utils.toArray<HTMLElement>("[data-header]").forEach((sec) => {
        ScrollTrigger.create({ trigger: sec, start: "top 72px", end: "bottom 72px",
          onToggle: (self) => { if (self.isActive) setHeaderDark(sec.dataset.header === "dark"); } });
      });
    }, root);
    return () => { ctx.revert(); lenis?.destroy(); };
  }, []);

  useEffect(() => {
    if (menu) lenisRef.current?.stop(); else lenisRef.current?.start();
    document.body.style.overflow = menu ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault(); setMenu(false);
    const el = document.querySelector(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const nav = [["#servicos", "Serviços"], ["#clientes", "Clientes"], ["#planos", "Planos"], ["#processo", "Como funciona"], ["#faq", "Dúvidas"]] as const;

  return (
    <div ref={root} className="bg-ink text-paper">
      {/* Header */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerDark ? "text-paper" : "text-anilox"}`}>
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
          <a href="#topo" onClick={go("#topo")} aria-label="Anilox Design — voltar ao topo" className="shrink-0">
            <Image src={logo} alt="Anilox Design & Publicidade" className={`h-8 w-auto object-contain sm:h-9 md:h-10 ${headerDark ? "logo-white" : "logo-dark"}`} priority />
          </a>
          <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
            {/* Mobile: CTA compacto só com ícone, para não espremer a logo */}
            <a href={wa("Olá! Vim pelo site da Anilox Design e quero saber mais sobre os planos de marketing digital.")}
              target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
              className={`btn h-12 w-12 md:hidden ${headerDark ? "bg-paper text-anilox hover:bg-mist" : "bg-anilox text-paper hover:bg-vivid"}`}>
              <MessageCircle className="h-5 w-5" />
            </a>
            <a href={wa("Olá! Vim pelo site da Anilox Design e quero saber mais sobre os planos de marketing digital.")}
              target="_blank" rel="noopener noreferrer"
              className={`btn hidden px-6 py-3 text-sm md:inline-flex ${headerDark ? "bg-paper text-anilox hover:bg-mist" : "bg-anilox text-paper hover:bg-vivid"}`}>
              <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
            </a>
            <button onClick={() => setMenu(true)} aria-label="Abrir menu" aria-expanded={menu}
              className={`btn h-12 w-12 border ${headerDark ? "border-paper/40 hover:bg-paper hover:text-anilox" : "border-anilox/40 hover:bg-anilox hover:text-paper"}`}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen menu */}
      <div className={`fixed inset-0 z-[60] bg-ink/85 backdrop-blur-2xl transition-all duration-500 ${menu ? "visible opacity-100" : "invisible opacity-0"}`} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="mx-auto flex h-full max-w-[1440px] flex-col px-5 py-5 md:px-10">
          <div className="flex items-center justify-between">
            <Image src={logo} alt="Anilox Design" className="logo-white h-9 w-auto object-contain" />
            <button onClick={() => setMenu(false)} aria-label="Fechar menu" className="btn h-12 w-12 border border-paper/40 text-paper hover:bg-paper hover:text-anilox"><X className="h-5 w-5" /></button>
          </div>
          <nav className="mt-auto flex flex-col gap-1 pb-6">
            {nav.map(([href, label], i) => (
              <a key={href} href={href} onClick={go(href)}
                className="display-xl group flex items-baseline gap-4 text-[13vw] leading-[1.02] text-paper transition-colors hover:text-lilac sm:text-6xl lg:text-7xl">
                <span className="text-sm font-bold tracking-widest text-lilac">0{i + 1}</span>{label}
                <ArrowUpRight className="h-8 w-8 opacity-0 transition group-hover:opacity-100" />
              </a>
            ))}
            <p className="mt-8 text-paper/70">Lauro de Freitas/BA · seg a sex, 8h às 17h · <a className="underline" href={WA} target="_blank" rel="noopener noreferrer">(71) 99728-4970</a></p>
          </nav>
        </div>
      </div>

      <main id="topo">
        {/* HERO — máscara tipográfica */}
        <section data-hero data-header="dark" className="grain relative flex min-h-[100dvh] flex-col overflow-hidden bg-ink px-4 pb-8 pt-24 md:px-6">
          <div data-hero-inner className="relative flex flex-1 flex-col">
            <div className="flex items-start justify-between gap-4 px-1 text-paper/80">
              <p data-hero-fade className="eyebrow max-w-[220px]">Agência de marketing digital</p>
              <p data-hero-fade className="eyebrow hidden text-right sm:block">Lauro de Freitas — Bahia</p>
            </div>
            <h1 className="sr-only">Anilox Design — agência de marketing digital e design gráfico em Lauro de Freitas/BA</h1>
            <div aria-hidden="true" className="relative my-auto select-none">
              <svg viewBox="0 0 1200 340" className="w-full" role="img" aria-label="ANILOX">
                <defs>
                  <mask id="heroMask">
                    <rect width="1200" height="340" fill="black" />
                    <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle"
                      fontFamily="var(--font-outfit), sans-serif" fontWeight="700" fontSize="300" letterSpacing="-6" fill="white">ANILOX</text>
                  </mask>
                </defs>
                <foreignObject width="1200" height="340" mask="url(#heroMask)">
                  <div className="hero-mask-bg" style={{ width: "1200px", height: "340px" }} />
                </foreignObject>
              </svg>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                <span className="display-xl flex text-[19.5vw] leading-none text-transparent lg:text-[290px]">
                  {"ANILOX".split("").map((c, i) => (
                    <span key={i} className="line-mask"><span data-hero-letter className="line-inner">{c}</span></span>
                  ))}
                </span>
              </div>
            </div>
            <div className="grid items-end gap-6 px-1 md:grid-cols-[1.2fr_.8fr]">
              <p data-hero-fade className="display-xl text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
                Muito além de<br />posts <span className="text-lilac">bonitos.</span>
              </p>
              <div data-hero-fade>
                <p className="max-w-md text-lg font-light leading-relaxed text-paper/85">
                  Conteúdo, design e tráfego pago para transformar a presença digital do seu negócio em conversas no WhatsApp e vendas — em Lauro de Freitas, Salvador e região.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#planos" onClick={go("#planos")} className="btn bg-paper px-7 py-4 text-anilox hover:bg-mist">Ver planos e valores</a>
                  <a href={wa("Olá! Quero uma análise do Instagram do meu negócio. Pode me ajudar?")} target="_blank" rel="noopener noreferrer"
                    className="btn border border-paper/50 px-7 py-4 text-paper hover:bg-paper hover:text-anilox">Análise gratuita</a>
                </div>
              </div>
            </div>
            <p data-hero-fade className="mt-8 flex items-center gap-2 px-1 text-sm uppercase tracking-[.25em] text-paper/60">
              Role para descobrir <ArrowDown className="h-4 w-4 animate-bounce" />
            </p>
          </div>
        </section>

        {/* MANIFESTO */}
        <section data-manifesto data-header="dark" className="grain relative z-10 overflow-hidden bg-anilox px-5 py-24 md:px-10 md:py-36">
          <p className="eyebrow text-mist/70" data-fade>Nosso manifesto</p>
          <h2 data-lines className="display-xl mt-8 max-w-6xl text-[11vw] leading-[1.04] sm:text-6xl lg:text-[86px]">
            <Lines lines={[
              <>Curtida não</>,
              <>paga conta. <span data-pill className="mx-1 inline-block h-[.72em] w-[1.9em] origin-left rounded-full bg-gradient-to-r from-lilac to-vivid align-[-.08em]" /></>,
              <>Estratégia <span className="text-mist">vende.</span></>,
            ]} />
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["O que fazemos", "Há mais de 10 anos, gestão de redes sociais, tráfego pago, design e sites — uma infraestrutura de marketing voltada para conversão, não para vaidade."],
              ["Para quem", "Lojas, óticas, pousadas, restaurantes, clínicas e prestadores de serviço que precisam ser encontrados por quem quer comprar."],
              ["Como cobramos", "Preço aberto no site, sem contrato longo: Básico R$ 149,90/mês e Profissional R$ 199,00/mês. A verba de anúncios vai direto à Meta."],
            ].map(([t, d]) => (
              <div key={t} data-fade className="border-t border-paper/30 pt-6">
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide">{t}</h3>
                <p className="mt-3 font-light leading-relaxed text-paper/85">{d}</p>
              </div>
            ))}
          </div>
          <a data-fade href={wa("Olá! Vim pelo site e quero conversar sobre o marketing do meu negócio.")} target="_blank" rel="noopener noreferrer"
            className="btn mt-14 bg-paper px-8 py-4 text-anilox hover:bg-mist">Conversar com a Anilox <ArrowUpRight className="h-5 w-5" /></a>
        </section>

        {/* SERVIÇOS */}
        <section id="servicos" data-header="dark" className="relative z-10 overflow-hidden bg-ink px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[180px_1fr]">
            <div className="relative hidden lg:block">
              <h2 data-slide-left className="vertical-title display-xl absolute left-0 top-0 text-[150px] leading-none text-paper/95">Serviços</h2>
            </div>
            <div>
              <h2 data-lines className="display-xl text-5xl lg:hidden"><Lines lines={[<>Serviços</>]} /></h2>
              <p data-fade className="max-w-2xl text-xl font-light leading-relaxed text-paper/85">
                Não vamos apenas “fazer posts”. Implementamos a estrutura completa para o seu negócio aparecer, ser lembrado e ser chamado no WhatsApp.
              </p>
              <div className="mt-14 grid gap-5 md:grid-cols-2">
                {SERVICES.map((s, i) => (
                  <article key={s.title} data-fade className={`card-hover group overflow-hidden rounded-3xl border border-paper/15 bg-deep p-8 hover:bg-paper hover:text-anilox ${i === 0 ? "md:col-span-2 lg:p-12" : ""}`}>
                    <div className="flex items-start justify-between">
                      <s.icon className="h-9 w-9 text-lilac transition group-hover:text-vivid" />
                      <span className="font-display text-lg font-semibold text-paper/40 group-hover:text-anilox/40">{s.n}</span>
                    </div>
                    <h3 className="display-xl mt-16 text-3xl lg:text-4xl">{s.title}</h3>
                    <p className="mt-4 max-w-xl font-light leading-relaxed opacity-85">{s.desc}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.tags.map((t) => <li key={t} className="rounded-full border border-current px-3 py-1 text-xs font-semibold uppercase tracking-wider opacity-80">{t}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAIXA TIPOGRÁFICA */}
        <section data-band data-header="dark" aria-hidden="true" className="relative z-10 overflow-hidden bg-ink py-10 md:py-16">
          <p data-band-a className="marquee-line display-xl text-[15vw] leading-none text-paper lg:text-[190px]">Design que vende — Design que vende —</p>
          <p data-band-b className="marquee-line display-xl outline-text text-[15vw] leading-none lg:text-[190px]">Marketing com método — Marketing com método —</p>
        </section>

        {/* SEGMENTOS */}
        <section id="segmentos" data-segmentos data-header="light" className="relative z-10 overflow-hidden bg-paper px-5 py-24 text-anilox md:px-10 md:py-32">
          <p className="eyebrow text-lilac" data-fade>Quem atendemos</p>
          <h2 data-lines className="display-xl mt-6 max-w-5xl text-[11vw] leading-[1.02] sm:text-6xl lg:text-[80px]">
            <Lines lines={[<>Negócios locais,</>, <>presença <span className="text-vivid">profissional.</span></>]} />
          </h2>
          <p data-fade className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-anilox/80">
            De Lauro de Freitas a Feira de Santana, trabalhamos com quem vende para a própria região — e precisa aparecer na hora certa, para a pessoa certa.
          </p>
          <div data-segments className="mt-14 grid gap-5 sm:grid-cols-2 lg:flex lg:w-[118%]">
            {SEGMENTS.map((s) => (
              <article key={s.title} data-fade className="card-hover group relative min-h-[340px] flex-1 overflow-hidden rounded-3xl bg-anilox text-paper">
                <div className={`card-art absolute inset-0 bg-gradient-to-br ${s.hue}`} />
                <div className="grain absolute inset-0" />
                <div className="relative flex h-full flex-col justify-end p-7">
                  <h3 className="display-xl text-2xl leading-tight lg:text-[28px]">{s.title}</h3>
                  <p className="mt-3 font-light leading-relaxed text-paper/85">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CLIENTES — PROVA SOCIAL */}
        <section id="clientes" data-header="dark" className="grain relative z-10 overflow-hidden bg-ink px-5 py-24 md:px-10 md:py-32">
          <p className="eyebrow text-lilac" data-fade>Prova social</p>
          <h2 data-lines className="display-xl mt-6 max-w-5xl text-[11vw] leading-[1.02] sm:text-6xl lg:text-[80px]">
            <Lines lines={[<>Quem já confia,</>, <>aparece <span className="text-lilac">no feed.</span></>]} />
          </h2>
          <div className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6">
            <p data-fade className="max-w-2xl text-lg font-light leading-relaxed text-paper/85">
              Não precisa acreditar na gente: entra no Instagram dos nossos clientes e vê o trabalho acontecendo, toda semana.
            </p>
            <p data-fade className="flex items-baseline gap-3">
              <span className="display-xl text-6xl text-lilac lg:text-7xl">10+</span>
              <span className="max-w-[10rem] text-sm font-light uppercase tracking-widest text-paper/70">anos de estrada em design e publicidade</span>
            </p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {CLIENTS.map((c, i) => (
              <article key={c.name} data-fade className={`card-hover group relative flex flex-col overflow-hidden rounded-3xl bg-anilox text-paper ${i === 1 ? "lg:mt-12" : ""}`}>
                <div className={`card-art absolute inset-0 bg-gradient-to-br ${c.hue}`} />
                <div className="grain absolute inset-0" />
                <div className="relative flex flex-1 flex-col p-7 lg:p-8">
                  <p className="text-xs font-bold uppercase tracking-[.25em] text-mist/80">{c.segment}</p>
                  <h3 className="display-xl mt-4 text-3xl leading-tight">{c.name}</h3>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-semibold">{c.stat}</span>
                    <span className="text-sm font-light text-paper/80">{c.statLabel}</span>
                  </p>
                  <p className="mt-4 flex-1 font-light leading-relaxed text-paper/85">{c.desc}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {c.links.map((l) => (
                      <a key={l.handle} href={l.url} target="_blank" rel="noopener noreferrer"
                        aria-label={`Ver o Instagram de ${c.name}: ${l.handle}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-paper/40 px-4 py-2 text-sm font-semibold transition hover:bg-paper hover:text-anilox">
                        {l.handle} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p data-fade className="mt-8 text-sm font-light text-paper/60">Seguidores conferidos no Instagram em dezembro de 2026. Nas óticas, mostramos os perfis mais fortes da rede — são 8 unidades no total.</p>
        </section>

        {/* PLANOS */}
        <section id="planos" data-planos data-header="dark" className="grain relative z-10 overflow-hidden bg-deep px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[200px_1fr]">
            <div className="relative hidden lg:block">
              <div data-planos-title className="absolute left-0 top-0">
                <h2 className="vertical-title display-xl text-[150px] leading-none text-paper/95">Planos</h2>
              </div>
            </div>
            <div>
              <p className="eyebrow text-lilac" data-fade>Investimento transparente</p>
              <h2 data-lines className="display-xl mt-6 text-[11vw] leading-[1.02] sm:text-6xl lg:text-[76px]">
                <Lines lines={[<>Preço aberto,</>, <>sem letra <span className="text-lilac">miúda.</span></>]} />
              </h2>
              <p data-fade className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-paper/85">
                Sem exigência de contrato de longo prazo: você comprova o retorno mês a mês. A verba de anúncios é paga por você direto à Meta/Instagram.
              </p>
              <div className="mt-14 grid gap-6 lg:grid-cols-2">
                <article data-slide-left className="card-hover flex flex-col rounded-[28px] border border-paper/20 bg-ink/60 p-8 lg:p-10">
                  <h3 className="display-xl text-3xl">Básico</h3>
                  <p className="mt-3 font-light text-paper/80">Presença profissional constante e captação base para o seu negócio.</p>
                  <p className="mt-8"><span className="font-display text-6xl font-semibold">R$ 149,90</span><span className="text-paper/70">/mês</span></p>
                  <ul className="mt-8 flex-1 space-y-3.5 font-light">
                    {["8 posts prontos para o feed", "8 artes para Stories", "8 fotos por mês postadas com legendas (fotos enviadas por você)", "Postagens programadas", "Gerenciamento de campanhas de tráfego pago", "Relatório mensal simples"].map((f) => (
                      <li key={f} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-lilac" />{f}</li>
                    ))}
                  </ul>
                  <a href={wa("Olá! Quero saber mais sobre o Plano Básico (R$ 149,90/mês) da Anilox Design.")} target="_blank" rel="noopener noreferrer"
                    className="btn mt-10 border border-paper/50 px-7 py-4 text-paper hover:bg-paper hover:text-anilox">Quero o Básico</a>
                </article>
                <article data-slide-right className="card-hover relative flex flex-col rounded-[28px] bg-paper p-8 text-anilox lg:p-10">
                  <span className="absolute -top-4 left-8 rounded-full bg-vivid px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">Recomendado</span>
                  <h3 className="display-xl text-3xl">Profissional</h3>
                  <p className="mt-3 font-light text-anilox/80">Para quem quer ser encontrado no Instagram <em>e</em> no Google.</p>
                  <p className="mt-8"><span className="font-display text-6xl font-semibold">R$ 199,00</span><span className="text-anilox/70">/mês</span></p>
                  <ul className="mt-8 flex-1 space-y-3.5 font-light">
                    {["Tudo do Plano Básico", "2 Reels editados com IA por mês", "1 post carrossel por mês", "12 fotos por mês postadas com legenda e tratamento caprichado", "Textos de venda mais trabalhados", "Landing page com hospedagem gratuita", "Presença estruturada no Google (site no Google)"].map((f) => (
                      <li key={f} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-vivid" />{f}</li>
                    ))}
                  </ul>
                  <a href={wa("Olá! Quero saber mais sobre o Plano Profissional (R$ 199,00/mês) da Anilox Design.")} target="_blank" rel="noopener noreferrer"
                    className="btn mt-10 bg-anilox px-7 py-4 text-paper hover:bg-vivid">Quero o Profissional</a>
                </article>
              </div>
              <p data-fade className="mt-8 max-w-3xl text-sm font-light leading-relaxed text-paper/70">
                Nota importante: os valores são os honorários da Anilox Design. O orçamento de mídia (anúncios) é definido por você e pago diretamente à plataforma (Meta/Instagram).
              </p>
            </div>
          </div>
        </section>

        {/* PROCESSO */}
        <section id="processo" data-header="light" className="relative z-10 overflow-hidden bg-mist px-5 py-24 text-anilox md:px-10 md:py-32">
          <p className="eyebrow text-lilac" data-fade>Como funciona</p>
          <h2 data-lines className="display-xl mt-6 max-w-5xl text-[11vw] leading-[1.02] sm:text-6xl lg:text-[80px]">
            <Lines lines={[<>Você aprova.</>, <>A gente <span className="text-vivid">executa.</span></>]} />
          </h2>
          <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["01", "Você envia o material", "Fotos brutas, produtos e ofertas pelo WhatsApp. Sem produção complicada."],
              ["02", "Nós produzimos", "Tratamento visual, arte, legenda e estrutura da campanha com a sua identidade."],
              ["03", "Você aprova", "Sua única função gerencial: revisar o cronograma e dizer “pode postar”."],
              ["04", "Nós executamos", "Agendamento, lançamento dos anúncios e otimização a partir das métricas."],
            ].map(([n, t, d], i) => (
              <article key={n} data-fade className={`card-hover rounded-3xl bg-paper p-8 ${i % 2 ? "xl:mt-14" : ""}`}>
                <span className="display-xl text-6xl text-lilac">{n}</span>
                <h3 className="display-xl mt-10 text-2xl">{t}</h3>
                <p className="mt-3 font-light leading-relaxed text-anilox/80">{d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" data-header="light" className="relative z-10 bg-paper px-5 py-24 text-anilox md:px-10 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow text-lilac" data-fade>Dúvidas frequentes</p>
              <h2 data-lines className="display-xl mt-6 text-5xl leading-[1.02] lg:text-7xl"><Lines lines={[<>Perguntas</>, <><span className="text-vivid">diretas,</span></>, <>respostas</>, <>diretas.</>]} /></h2>
            </div>
            <div className="divide-y divide-anilox/15 border-y border-anilox/15">
              {FAQS.map((f) => (
                <details key={f.q} data-fade className="group">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 font-display text-xl font-semibold lg:text-2xl">
                    {f.q}<Plus className="faq-plus h-6 w-6 shrink-0 text-vivid" />
                  </summary>
                  <p className="max-w-3xl pb-7 font-light leading-relaxed text-anilox/85">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section data-header="dark" className="grain relative z-10 overflow-hidden bg-anilox px-5 py-28 text-center md:px-10 md:py-40">
          <Rocket data-fade className="mx-auto h-10 w-10 text-mist" />
          <h2 data-lines className="display-xl mx-auto mt-8 max-w-5xl text-[12vw] leading-[1.0] sm:text-7xl lg:text-[96px]">
            <Lines lines={[<>Pronto para ser</>, <><span className="text-mist">encontrado?</span></>]} />
          </h2>
          <p data-fade className="mx-auto mt-8 max-w-2xl text-xl font-light leading-relaxed text-paper/90">
            Chama no WhatsApp, conta como está o marketing do seu negócio hoje e a gente te mostra o próximo passo — sem compromisso.
          </p>
          <a data-fade href={wa("Olá! Vim pelo site da Anilox Design e quero conversar sobre o marketing do meu negócio.")} target="_blank" rel="noopener noreferrer"
            className="btn mt-12 bg-paper px-10 py-5 text-lg text-anilox hover:bg-mist">
            <MessageCircle className="h-6 w-6 text-vivid" /> Falar com a Anilox
          </a>
          <p data-fade className="mt-6 text-sm uppercase tracking-[.25em] text-paper/70">Seg a sex · 8h às 17h · Lauro de Freitas/BA</p>
        </section>
      </main>

      <footer data-header="dark" className="relative z-10 bg-ink px-5 pb-10 pt-16 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <Image src={logo} alt="Anilox Design & Publicidade" className="logo-white h-12 w-auto object-contain" />
          <div className="mt-12 grid gap-10 border-t border-paper/15 pt-10 text-paper/80 md:grid-cols-4">
            <address className="font-light not-italic leading-relaxed">
              <strong className="text-paper">Anilox Design</strong><br />
              Agência de marketing digital<br />Lauro de Freitas/BA<br />
              Seg a sex, 8h às 17h
            </address>
            <nav aria-label="Serviços e cidades" className="flex flex-col gap-2.5 font-light">
              <Link className="hover:text-paper" href="/agencia-de-marketing-digital-lauro-de-freitas">Marketing digital em Lauro de Freitas</Link>
              <Link className="hover:text-paper" href="/gestao-de-redes-sociais-lauro-de-freitas">Gestão de redes sociais</Link>
              <Link className="hover:text-paper" href="/marketing-digital-salvador">Marketing digital em Salvador</Link>
            </nav>
            <nav aria-label="Navegação" className="flex flex-col gap-2.5 font-light">
              {nav.map(([href, label]) => <a key={href} href={href} onClick={go(href)} className="hover:text-paper">{label}</a>)}
            </nav>
            <div className="flex flex-col gap-2.5 font-light">
              <a className="hover:text-paper" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp (71) 99728-4970</a>
              <a className="hover:text-paper" href="https://www.instagram.com/anilox_oficial/" target="_blank" rel="noopener noreferrer">Instagram @anilox_oficial</a>
            </div>
          </div>
          <p className="mt-12 text-sm text-paper/50">© {new Date().getFullYear()} Anilox Design. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <a href={wa("Olá! Vim pelo site da Anilox Design.")} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Anilox Design no WhatsApp"
        className="btn fixed bottom-5 right-5 z-50 h-14 w-14 bg-vivid text-white shadow-2xl shadow-vivid/40 hover:bg-anilox">
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

