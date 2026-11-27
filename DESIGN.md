

# DESIGN.md: OBZA (Estúdio de Engenharia de Software)


## 1. Identidade e Posicionamento
- **Marca:** OBZA (estúdio de software sob medida: sistemas web, ERPs offline-first, convites digitais interativos com painel de portaria e landing pages de alta conversão).
- **Logo:** `use_obza/obza_logo.png` (símbolo geométrico de losango partido + escrita `OBZA` em branco `#FFFFFF`).
- **Tom de voz:** Direto, técnico, sóbrio e sem adjetivos vazios. Foco em performance, confiabilidade e resultado real.

## 2. Paleta de Cores (Dark Mode Estrito)
- **Fundo Principal (Canvas):** `#08090A`
- **Superfície Secundária (Alternância de seções / Cards):** `#111214`
- **Superfície Elevada (Inputs / Botões secundários):** `#181A1E`
- **Texto Principal:** `#F4F4F5` (contraste > 15:1)
- **Texto Secundário:** `#8A8F98` (contraste > 5.5:1)
- **Texto Apagado (Scroll-reveal inicial):** `#2A2D34`
- **Ação Principal (CTA):** Fundo `#FFFFFF` com texto `#08090A` (hover `#E4E4E7`).
- **Cor de Status (uso estrito em fragmentos reais de UI):** Verde `#22C55E` (check-in/online) e Vermelho `#EF4444` (alerta de duplicado).
- **Proibido:** Degradês, glows, sombras em elementos parados, bordas decorativas de 1px sobrando. Separação visual feita por respiro (whitespace) e mudança sutil de tom de superfície.

## 3. Tipografia (Google Fonts / next/font)
- **Display / Títulos:** `Space Grotesk` (pesos `500`, `600`, `700`)
  - Wordmark monumental (Hero/Footer): `clamp(4.5rem, 18vw, 15rem)`, peso `700`, line-height `0.85`, tracking `-0.04em`.
  - Statement / H1: `clamp(2.5rem, 5.5vw, 4.9rem)` (~78px no desktop), peso `600`, line-height `0.95` a `1.05`, tracking `-0.03em`.
  - H2 / Títulos de projeto: `clamp(1.75rem, 3vw, 2.5rem)`, peso `600`, line-height `1.05`, tracking `-0.02em`.
- **Corpo / UI:** `Geist` (pesos `400`, `500`)
  - Texto corrido: `17px` (`1.0625rem`), peso `400/500`, line-height `1.45`, medida máxima `65ch`.
  - Números e métricas: sempre com `font-variant-numeric: tabular-nums`.
- **Regra Anti-Slop:** Nenhum título pode passar de **2 linhas** em desktop. Sem pill badges ou eyebrows acima de títulos.

## 4. Movimento e Curvas (Medido)
- **Transição padrão (hover, foco, accordion):** `0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- **Transição estrutural (carrossel, reveal):** `0.5s cubic-bezier(0.4, 0, 0.2, 1)`
- **Acessibilidade:** Obrigatório `@media (prefers-reduced-motion: reduce)` desligando todas as animações e transições.

## 5. Arquitetura da Página (Ordem dos Blocos, Camada 1)
1. **Header Fixo Minimalista:** Símbolo `OBZA` à esquerda; CTA único ("Iniciar projeto" -> WhatsApp) + botão `Menu` à direita.
2. **Hero Monumental:**
   - Metade superior: Promessa em 2 linhas (`Space Grotesk`) + parágrafo curto de posicionamento à esquerda; mini-card dinâmico de status/preview à direita.
   - Base do Hero: Wordmark gigante `OBZA` ocupando 100% da largura da tela.
3. **Statement de Impacto:** Frase central grande (~78px) conectando a dor do cliente ao software bem feito (preparada para scroll-reveal na Camada 2).
4. **Bloco de Engenharia & Garantias (2 colunas):**
   - Esquerda: Grid limpo com pilares técnicos reais (ex: `Offline-First`, `386 Testes Automatizados`, `Zero Template`, `Deploy na Vercel`).
   - Direita: Explicação direta de como o estúdio trabalha (sem depoimentos falsos).
5. **Projetos em Destaque (Carrossel Horizontal `← Drag →`):**
   - 3 projetos reais:
     1. **Obza Eventos** (Convite Digital + Painel da Portaria com detecção automática de duplicados).
     2. **ERP Oficina 2T/4T** (Gestão offline-first em SQLite, validado com 386 testes automatizados).
     3. **Landing Pages & Sistemas Web** (Interfaces editoriais de alta conversão e formulários inteligentes).
   - **Regra Visual:** Em vez de prints estáticos genéricos, renderizar **fragmentos reais de UI em código** (ex: mini-lista de check-in clicável, card de ordem de serviço offline).
6. **Manifesto do Estúdio (Sem foto pessoal):** Símbolo geométrico gigante da `OBZA` à esquerda + texto curto de posicionamento à direita (do código ao deploy, sem intermediários).
7. **FAQ (Accordion `+`):** 5 a 6 perguntas diretas sobre prazo, propriedade do código, manutenção e como começar.
8. **CTA Final + Footer Monumental:** Frase de fechamento + link direto de contato (`WhatsApp` / `Instagram`) + Wordmark gigante `OBZA` de ponta a ponta.

## 6. Regras de Implementação
- Stack: Next.js (App Router) + Tailwind CSS.
- Responsivo a partir de `360px` de largura.
- Nunca inventar números de clientes, faturamento ou depoimentos.

## 7. Comportamento Mobile (360px a 767px)
- **Header Fixo:** Manter o símbolo `OBZA` à esquerda, e o botão CTA ("Iniciar projeto") + botão `Menu` sempre visíveis à direita (o CTA não vai para dentro do menu).
- **Hero:** Empilhamento vertical: promessa (2 linhas) no topo, preview/fragmento no meio (largura total com padding lateral de 16px) e wordmark `OBZA` ocupando 100% da largura na base.
- **Grid de Engenharia & Garantias:** 2 colunas (`grid-cols-2`) com espaçamento limpo.
- **Lista de Especialidades (O que construímos):** Preview/fragmento no topo e lista vertical abaixo; apenas o item ativo em `#F4F4F5` (os demais em `#2A2D34` / `#8A8F98`).
- **Projetos em Destaque (Carrossel Touch):** Remover qualquer indicador/cursor de `Drag`. Usar carrossel horizontal com `overflow-x-auto snap-x snap-mandatory` (largura do card ~`88vw` para deixar a borda do próximo card visível) + setas `←` e `→` abaixo do carrossel. Cabeçalho do card com Título à esquerda e botão `Ver projeto` à direita.
- **Manifesto:** Símbolo geométrico gigante da `OBZA` acima do bloco de texto (sem foto pessoal).
- **Footer:** Links rápidos à esquerda, botão de seta `↑` (voltar ao topo) à direita, contato (`WhatsApp` / `Instagram`) acima do wordmark gigante `OBZA` de ponta a ponta.