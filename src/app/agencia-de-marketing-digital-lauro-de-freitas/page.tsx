import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";

export const metadata: Metadata = {
  title: "Agência de Marketing Digital em Lauro de Freitas/BA",
  description: "Anilox Design: agência de marketing digital em Lauro de Freitas/BA. Redes sociais, tráfego pago, design e sites para lojas, óticas, pousadas e serviços. Planos a partir de R$ 149,90/mês.",
  alternates: { canonical: "/agencia-de-marketing-digital-lauro-de-freitas" },
};

export default function Page() {
  return <LocalPage c={{
    eyebrow: "Lauro de Freitas · Bahia",
    title: "Agência de marketing digital em Lauro de Freitas",
    intro: "A Anilox Design é uma agência de marketing digital e design gráfico de Lauro de Freitas/BA. A gente cuida das redes sociais, dos anúncios e da presença no Google de negócios locais — com preço aberto, sem contrato longo e atendimento direto no WhatsApp.",
    sections: [
      { h: "Marketing feito para quem vende na região", p: "Vilas do Atlântico, Pitangueiras, Buraquinho, Itinga, Centro, Estrada do Coco: quem compra de você mora ou passa por perto. Por isso nossas campanhas usam segmentação por geolocalização e intenção de compra, para o anúncio aparecer para quem realmente pode entrar na sua loja, pedir no seu delivery ou reservar no seu espaço — não para o Brasil inteiro." },
      { h: "O problema do alcance orgânico", p: "Depender só do alcance gratuito do Instagram é perder espaço para o concorrente que anuncia. Um perfil bonito e parado não gera conversa. A Anilox liga conteúdo constante, design profissional e tráfego pago a um objetivo simples: chamada no WhatsApp e venda." },
      { h: "O que está incluso", p: "Gestão de redes sociais com calendário organizado, artes para feed e stories, legendas que chamam para comprar, gerenciamento de campanhas no Meta Ads e relatório mensal de métricas. No Plano Profissional, você ainda ganha landing page com hospedagem gratuita e a estruturação da presença no Google." },
      { h: "Você aprova, a gente executa", p: "Você envia as fotos e ofertas pelo WhatsApp, aprova o cronograma e pronto: produção, agendamento, anúncios e otimização ficam com a Anilox. Atendimento de segunda a sexta, das 8h às 17h, pelo (71) 99728-4970." },
    ],
    bullets: ["Atendimento local, direto no WhatsApp", "Sem contrato de longo prazo", "Preço aberto: a partir de R$ 149,90/mês"],
    faq: [
      { q: "Quanto custa uma agência de marketing digital em Lauro de Freitas?", a: "Na Anilox Design, os planos mensais custam R$ 149,90 (Básico) e R$ 199,00 (Profissional), sem contrato longo. A verba de anúncios é paga por você direto à Meta/Instagram." },
      { q: "Vocês atendem quais bairros de Lauro de Freitas?", a: "Atendemos todo o município — Vilas do Atlântico, Pitangueiras, Buraquinho, Itinga, Centro e região da Estrada do Coco — além de Salvador, Camaçari e Feira de Santana, de forma online." },
      { q: "Preciso ter loja física para contratar?", a: "Não. Atendemos lojas, óticas, pousadas, restaurantes, clínicas, prestadores de serviço e lojas online que vendem para a região." },
    ],
    waText: "Olá! Vim pela página de marketing digital em Lauro de Freitas e quero saber mais sobre os planos da Anilox.",
  }} />;
}
