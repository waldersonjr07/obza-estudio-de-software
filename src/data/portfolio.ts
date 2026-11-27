export type MediaKind = "video" | "image";

export type PhoneAspect = "9/16" | "9/19.5";

export interface PortfolioMediaAsset {
  src: string;
  kind: MediaKind;
  label: string;
  caption: string;
  aspect?: PhoneAspect | "16/9" | "4/5";
  browserUrl?: string;
}

export interface LightboxItem {
  projectTitle: string;
  title: string;
  caption: string;
  src: string;
  kind: MediaKind;
}

export interface PlanetaMotoresCase {
  id: "planeta-motores";
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly [string, string, string];
  desktop: PortfolioMediaAsset;
  mobileScreens: readonly PortfolioMediaAsset[];
}

export interface ErosKayeCase {
  id: "eros-kaye";
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly [string, string, string];
  siteDesktop: PortfolioMediaAsset;
  siteMobile: PortfolioMediaAsset;
  anamneseFlow: PortfolioMediaAsset;
  emailSheet: PortfolioMediaAsset;
}

export interface ObzaEventosCase {
  id: "obza-eventos";
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly [string, string, string];
  invite: PortfolioMediaAsset;
  checkinPanel: PortfolioMediaAsset;
}

export interface PortfolioCatalog {
  planetaMotores: PlanetaMotoresCase;
  erosKaye: ErosKayeCase;
  obzaEventos: ObzaEventosCase;
}

/**
 * Todos os caminhos de midia correspondem exatamente (case-sensitive)
 * aos arquivos reais em /public para deploy sem falhas na Vercel (Linux).
 */
export const PORTFOLIO_CATALOG: PortfolioCatalog = {
  planetaMotores: {
    id: "planeta-motores",
    index: "01",
    category: "Sistema Web & ERP Sob Medida",
    title: "Planeta Motores",
    subtitle: "Gestão completa de oficina em tempo real",
    description:
      "Sistema interno desenhado sob medida para organizar ordens de serviço, controle financeiro, estoque e atendimento da oficina em um só lugar, com uso ágil no computador da recepção e no celular da equipe técnica.",
    highlights: [
      "Ordens de serviço, clientes e caixa centralizados sem planilhas paralelas",
      "Painel desktop de alta leitura para operação diária da oficina",
      "Acesso mobile com autenticação segura e navegação rápida na bancada",
    ],
    desktop: {
      src: "/PlanetaMotores_portfolio/erp_pm.mp4",
      kind: "video",
      label: "Painel Desktop",
      caption:
        "Navegação completa pelo ERP web da Planeta Motores com gestão operacional em tempo real.",
      aspect: "16/9",
      browserUrl: "app.planetamotores.com.br",
    },
    mobileScreens: [
      {
        src: "/PlanetaMotores_portfolio/pm_autenticacao.jpeg",
        kind: "image",
        label: "Autenticação",
        caption: "Tela de acesso seguro por perfil para a equipe da oficina.",
        aspect: "9/16",
      },
      {
        src: "/PlanetaMotores_portfolio/pm_home.jpeg",
        kind: "image",
        label: "Painel inicial",
        caption: "Resumo operacional adaptado para consulta rápida no celular.",
        aspect: "9/16",
      },
      {
        src: "/PlanetaMotores_portfolio/pm_menu.jpeg",
        kind: "image",
        label: "Navegação mobile",
        caption: "Menu direto para módulos financeiros, serviços e cadastros.",
        aspect: "9/16",
      },
    ],
  },

  erosKaye: {
    id: "eros-kaye",
    index: "02",
    category: "Landing Page & Automação de Triagem",
    title: "Eros Kaye Nutricionista",
    subtitle: "Captação de pacientes com pré-anamnese automatizada",
    description:
      "Landing page focada em autoridade e conversão integrada a um questionário guiado de pré-anamnese. O paciente responde tudo pelo celular antes da consulta e o nutricionista recebe a ficha estruturada automaticamente no e-mail.",
    highlights: [
      "Experiência responsiva sob medida no computador e no celular",
      "Fluxo de pré-anamnese interativo para qualificar pacientes sem fricção",
      "Geração e envio automático da ficha organizada direto para o e-mail",
    ],
    siteDesktop: {
      src: "/TeamEK_portfolio/ek_lp_desktop.mp4",
      kind: "video",
      label: "Site Desktop",
      caption:
        "Versão desktop da landing page com apresentação do método e chamada para agendamento.",
      aspect: "16/9",
      browserUrl: "eroskaye.com.br",
    },
    siteMobile: {
      src: "/TeamEK_portfolio/ek_lp_mobile.mp4",
      kind: "video",
      label: "Site Mobile",
      caption:
        "Versão mobile otimizada para tráfego de redes sociais e leitura rápida.",
      aspect: "9/19.5",
    },
    anamneseFlow: {
      src: "/TeamEK_portfolio/ek_anamnese.mp4",
      kind: "video",
      label: "Fluxo de Pré-Anamnese",
      caption:
        "Preenchimento guiado de rotina, objetivos e histórico antes da primeira consulta.",
      aspect: "9/19.5",
    },
    emailSheet: {
      src: "/TeamEK_portfolio/ficha_anamnese.png",
      kind: "image",
      label: "Ficha Automática no E-mail",
      caption:
        "Resumo estruturado entregue automaticamente na caixa de entrada do nutricionista.",
      aspect: "4/5",
    },
  },

  obzaEventos: {
    id: "obza-eventos",
    index: "03",
    category: "Web App de Eventos & Controle de Portaria",
    title: "Obza Eventos",
    subtitle: "Convite digital interativo integrado à portaria",
    description:
      "Plataforma completa para gestão de convidados: o participante interage com o convite digital pelo celular, confirma presença e recebe acesso direto, enquanto a portaria valida cada entrada em tempo real sem filas nem listas impressas.",
    highlights: [
      "Convite interativo personalizado com confirmação de presença pelo celular",
      "Painel da portaria ao vivo com busca rápida e registro imediato de check-in",
      "Integração direta entre confirmação do convidado e controle de acesso",
    ],
    invite: {
      src: "/obza_eventos/convite_ajustado.mp4",
      kind: "video",
      label: "1. Convite do Convidado",
      caption:
        "Experiência recebida pelo convidado no celular com confirmação e informações do evento.",
      aspect: "9/19.5",
    },
    checkinPanel: {
      src: "/obza_eventos/painel_eventos.mp4",
      kind: "video",
      label: "2. Painel da Portaria",
      caption:
        "Interface utilizada pela equipe na entrada para validar presença em tempo real.",
      aspect: "9/19.5",
    },
  },
};
