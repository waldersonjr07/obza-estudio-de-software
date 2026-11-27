export const CONTACT_LINKS = {
  whatsapp:
    "https://wa.me/5565998023661?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Obza%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
  whatsappDisplay: "(65) 99802-3661",
  instagram: "https://www.instagram.com/useobza",
  instagramHandle: "@useobza",
  email: "mailto:useobza@gmail.com",
  emailDisplay: "useobza@gmail.com",
} as const;

export const OBZA_LINKS = CONTACT_LINKS;

export const NAV_ITEMS = [
  { label: "Como trabalhamos", href: "#engenharia" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
] as const;

export const ENGINEERING_PILLARS = [
  {
    code: "01",
    title: "Sob medida de verdade",
    description:
      "Desenhado para a rotina da sua operação, sem funções inúteis que ninguém usa.",
  },
  {
    code: "02",
    title: "Zero template",
    description:
      "Interface criada do zero para a sua marca, rápida no celular e no computador.",
  },
  {
    code: "03",
    title: "Contato direto",
    description:
      "Você acompanha cada entrega semanalmente falando direto com quem executa.",
  },
  {
    code: "04",
    title: "Operação assistida",
    description:
      "A Obza cuida da hospedagem, segurança e atualizações contínuas para o seu sistema rodar liso todos os dias.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: "para-quem",
    question: "Para quem é a Obza?",
    answer:
      "Para pequenos negócios e profissionais que querem profissionalizar sua presença digital, automatizar tarefas manuais e sair das planilhas. Também atendemos empresas já estruturadas e organizadores de eventos que precisam de sistemas exclusivos, painéis de gestão e integrações sob medida para escalar a operação sem gargalos.",
  },
  {
    id: "prazo",
    question: "Qual o prazo médio de entrega?",
    answer:
      "Landing pages, sites institucionais e automações costumam ser entregues entre 4 e 6 semanas. Sistemas completos de gestão seguem entregas contínuas, com versões funcionais para validação a partir da 3ª ou 4ª semana.",
  },
  {
    id: "design-planejamento",
    question: "Preciso já ter o design, textos ou tudo planejado?",
    answer:
      "Não. Basta trazer o problema ou o objetivo do seu negócio. A Obza conduz o levantamento, desenha a interface do zero e estrutura toda a parte técnica.",
  },
  {
    id: "aprovacao-resultado",
    question: "E se eu não gostar do resultado?",
    answer:
      "Você acompanha o projeto em etapas e valida cada parte antes de avançarmos. Fazemos os ajustes necessários dentro do escopo combinado até tudo ficar exatamente como você precisa para aprovar e colocar no ar.",
  },
  {
    id: "hospedagem-manutencao",
    question: "Como funciona a hospedagem, manutenção e mensalidade?",
    answer:
      "Oferecemos planos de acompanhamento mensal onde a Obza cuida de toda a infraestrutura, monitoramento, suporte técnico e melhorias contínuas, mantendo seus dados sempre protegidos e o sistema no ar sem você precisar se preocupar com a parte técnica.",
  },
  {
    id: "ajustes-mensais",
    question: "Os ajustes mensais são ilimitados?",
    answer:
      "Não. O acompanhamento mensal inclui até 4 ajustes pontuais por mês (como trocas de texto, imagens, links ou pequenos ajustes de regra). Demandas extras ou novas funcionalidades são orçadas à parte, com total transparência.",
  },
  {
    id: "propriedade-dominio",
    question: "O domínio e o projeto ficam no meu nome?",
    answer:
      "Sim. Tudo o que é contratado para a sua operação (domínio, acessos e ativos da marca) pertence à sua empresa, sem amarras.",
  },
  {
    id: "pagamento",
    question: "Como funciona o pagamento?",
    answer:
      "Trabalhamos com 50% de entrada na aprovação da proposta para iniciar o desenvolvimento e 50% na entrega final. Para sistemas maiores, alinhamos condições sob medida diretamente na proposta.",
  },
  {
    id: "origem-atendimento",
    question: "Onde a Obza surgiu? Vocês atendem outras cidades?",
    answer:
      "A Obza nasceu em Cáceres (MT), mas atua de forma 100% digital atendendo empresas em todo o Brasil, com o mesmo acompanhamento direto independente da distância.",
  },
  {
    id: "comecar",
    question: "Como iniciar um projeto com a Obza?",
    answer:
      "Chame diretamente pelo WhatsApp no botão desta página e conte o que você precisa resolver. Fazemos uma conversa rápida para entender o cenário e enviamos uma proposta clara com escopo, prazo e investimento.",
  },
] as const;
