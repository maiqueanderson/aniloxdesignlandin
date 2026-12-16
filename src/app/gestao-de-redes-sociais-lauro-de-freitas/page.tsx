import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";

export const metadata: Metadata = {
  title: "Gestão de Redes Sociais em Lauro de Freitas/BA",
  description: "Gestão de redes sociais e social media em Lauro de Freitas/BA: calendário de posts, artes, legendas que vendem e tráfego pago. Planos a partir de R$ 149,90/mês, sem contrato longo.",
  alternates: { canonical: "/gestao-de-redes-sociais-lauro-de-freitas" },
};

export default function Page() {
  return <LocalPage c={{
    eyebrow: "Social media · Lauro de Freitas/BA",
    title: "Gestão de redes sociais em Lauro de Freitas",
    intro: "Seu Instagram parado ou postando sem estratégia? A Anilox Design faz a gestão completa das redes sociais do seu negócio: calendário, arte, legenda, agendamento e anúncios — para o perfil virar canal de vendas, não álbum de fotos.",
    sections: [
      { h: "Constância sem você virar refém do celular", p: "No Plano Básico são 8 posts prontos pro feed, 8 artes pra Stories e 8 fotos por mês postadas com legendas, a partir do material que você envia, com artes com a identidade da sua marca. Você aprova o cronograma uma vez e a gente executa o mês inteiro." },
      { h: "Legenda que chama para o WhatsApp", p: "Preço, tamanho, endereço, horário e chamada direta: cada post é escrito para responder a dúvida de quem quer comprar e levar a conversa para o seu WhatsApp — que é onde a venda de negócio local acontece." },
      { h: "Conteúdo + tráfego pago, juntos", p: "Post bom sem alcance não vende; anúncio sem perfil arrumado não converte. Por isso a gestão da Anilox já inclui o gerenciamento das campanhas no Meta Ads, com segmentação para Lauro de Freitas e região." },
      { h: "Relatório mensal, sem enrolação", p: "Todo mês você recebe as métricas que importam: alcance, conversas iniciadas, custo por conversa e o que vamos ajustar. Curtida é vaidade; conversa é cliente." },
    ],
    bullets: ["8 fotos/mês postadas com legendas no Básico", "12 fotos/mês e 2 Reels no Profissional", "Tráfego pago gerenciado nos dois planos"],
    faq: [
      { q: "Quanto custa gestão de redes sociais em Lauro de Freitas?", a: "Na Anilox Design, a partir de R$ 149,90/mês no Plano Básico, sem contrato longo. O Plano Profissional, R$ 199,00/mês, adiciona 2 Reels editados com IA, 1 carrossel, 12 fotos/mês com legenda e tratamento caprichado, landing page com hospedagem gratuita e presença no Google." },
      { q: "Vocês criam as artes ou eu preciso mandar tudo pronto?", a: "Você manda as fotos brutas e as informações das ofertas; a Anilox cria as artes, escreve as legendas e agenda tudo. Você só aprova." },
      { q: "A gestão inclui anúncios (tráfego pago)?", a: "Sim, o gerenciamento das campanhas está incluso nos planos. A verba de mídia é paga por você direto à Meta/Instagram, no valor que definir." },
    ],
    waText: "Olá! Quero saber mais sobre a gestão de redes sociais da Anilox Design.",
  }} />;
}
