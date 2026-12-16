import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";

export const metadata: Metadata = {
  title: "Marketing Digital em Salvador/BA",
  description: "Anilox Design: marketing digital para negócios de Salvador/BA — gestão de redes sociais, tráfego pago, design e sites, com planos a partir de R$ 149,90/mês e sem contrato longo.",
  alternates: { canonical: "/marketing-digital-salvador" },
};

export default function Page() {
  return <LocalPage c={{
    eyebrow: "Salvador · Bahia",
    title: "Marketing digital em Salvador",
    intro: "A Anilox Design atende negócios de Salvador com gestão de redes sociais, tráfego pago, design gráfico e sites — estrutura de agência, preço de negócio local e atendimento direto no WhatsApp, de segunda a sexta, das 8h às 17h.",
    sections: [
      { h: "Salvador é grande. Seu anúncio não precisa ser.", p: "Da Pituba ao Rio Vermelho, de Cajazeiras à Barra, quem compra de você está num raio de poucos quilômetros. Nossas campanhas segmentam por bairro e intenção de compra, para cada real de verba aparecer para quem pode virar cliente de verdade." },
      { h: "Presença profissional sem equipe interna", p: "Contratar designer, social media e gestor de tráfego separados custa caro. Na Anilox, um plano mensal cobre calendário de conteúdo, artes, legendas, agendamento, campanhas e relatório — você só envia o material e aprova." },
      { h: "Instagram e Google trabalhando juntos", p: "No Plano Profissional, além das redes sociais, você ganha landing page com hospedagem gratuita e a presença estruturada no Google: quem pesquisar seu serviço em Salvador encontra endereço, horário e botão de WhatsApp." },
      { h: "Preço aberto, sem contrato longo", p: "Básico R$ 149,90/mês e Profissional R$ 199,00/mês, publicados no site. A verba de anúncios vai direto à Meta. Se não fizer sentido, você cancela — a gente prefere segurar cliente com resultado, não com multa." },
    ],
    bullets: ["Segmentação por bairro de Salvador", "Planos a partir de R$ 149,90/mês", "Atendimento online, seg a sex 8h–17h"],
    faq: [
      { q: "A Anilox atende empresas de Salvador mesmo sendo de Lauro de Freitas?", a: "Sim. O atendimento é online, pelo WhatsApp (71) 99728-4970, de segunda a sexta das 8h às 17h, e as campanhas são segmentadas para os bairros de Salvador que você atende." },
      { q: "Quanto custa marketing digital em Salvador?", a: "Na Anilox Design, os planos mensais custam R$ 149,90 (Básico) e R$ 199,00 (Profissional), sem contrato longo. A verba de anúncios é paga direto à Meta/Instagram." },
      { q: "Quais serviços estão inclusos?", a: "Gestão de redes sociais, artes e legendas, calendário de postagens, gerenciamento de tráfego pago e relatório mensal. No Profissional: 2 Reels editados com IA, 1 carrossel, 12 fotos/mês com legenda e tratamento caprichado, landing page com hospedagem gratuita e presença no Google." },
    ],
    waText: "Olá! Tenho um negócio em Salvador e quero saber mais sobre os planos da Anilox Design.",
  }} />;
}
