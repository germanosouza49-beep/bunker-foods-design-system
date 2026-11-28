# Bunker Foods · Design System

Sistema de design da **Bunker Foods**, agência de marketing de performance especializada em food service. Esta biblioteca centraliza paleta, tipografia, componentes e padrões visuais reutilizáveis em todas as landing pages e materiais digitais da marca.

**Versão atual:** `v1.0.0`
**Stack:** HTML + CSS puros (zero build step, compatível com Método Zero)

---

## Princípios

1. **Food service é o nicho, nunca generalista** — toda landing conversa com dono de restaurante (hamburgueria, pizzaria, delivery, dark kitchen, rede).
2. **Anti-promessa no corpo, agressivo no gancho** — o hook é direto e provocador, mas o conteúdo prega previsibilidade e longo prazo, nunca "resultado mágico".
3. **Método Ecossistema como posicionamento central** — 3 canais (iFood, salão, canal próprio) rodando juntos.
4. **Tom técnico, direto, confiável** — fala a língua do dono (CMV, ROAS, ticket, pedido). Provoca pra quebrar crença.

---

## Arquivos

| Arquivo | Função |
|---|---|
| `tokens.css` | Design tokens (paleta, tipografia, escala, espaçamentos, sombras, animações), reset e utilities base (`.container`, `.section`, `.reveal`) |
| `components.css` | Componentes e padrões de seção (`.btn`, `.topbar`, `.hero`, `.pillar`, `.case-card`, `.faq`, `.footer`, etc) |
| `styleguide.html` | Página viva mostrando todos os componentes renderizados |
| `sync.sh` | Script de instalação pra copiar os arquivos pra um projeto novo |

---

## Como usar em um projeto novo

### Instalação via script

Clone a versão legada e copie os estilos para seu projeto.

```bash
git clone --depth 1 --branch v1.0.0 https://github.com/germanosouza49-beep/bunker-foods-design-system.git
bash bunker-foods-design-system/sync.sh v1.0.0 ./meu-projeto
```

### Referência no HTML

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nova Landing Bunker Foods</title>

  <!-- Fontes obrigatórias -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">

  <!-- Design system -->
  <link rel="stylesheet" href="/tokens.css">
  <link rel="stylesheet" href="/components.css">

  <!-- Estilos específicos do projeto (opcional) -->
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <!-- usa as classes do DS diretamente -->
  <button class="btn btn--primary">Aplicar agora</button>
</body>
</html>
```

---

## Paleta oficial (extraída da logo Bunker Foods)

| Token | Hex | Uso |
|---|---|---|
| `--c-cream` | `#FAF6F0` | Background principal (light) |
| `--c-cream-soft` | `#F5EFE6` | Background soft (section alternada) |
| `--c-brown` | `#3D1A0A` | Marca, texto forte |
| `--c-brown-deep` | `#2A1308` | Texto principal, seção dark |
| `--c-brown-mid` | `#5C2A12` | Texto secundário |
| `--c-orange` | `#F26B1F` | Primary (CTAs, destaques, "un" da logo) |
| `--c-orange-deep` | `#E55A0F` | Hover do primary |
| `--c-red` | `#E62E1A` | Accent (tagline "FOOD SOLUTIONS", urgência) |
| `--c-success` | `#2D7A3E` | Badges de garantia |

Aliases semânticos disponíveis: `--bg`, `--bg-soft`, `--bg-dark`, `--text`, `--text-mid`, `--text-inverse`, `--primary`, `--primary-deep`, `--accent`, `--border`.

---

## Tipografia

Três famílias obrigatórias via Google Fonts:

- **Bricolage Grotesque** (display, pesos 400-800) — headlines, valores grandes, eyebrows de impacto
- **DM Sans** (body, pesos 400-700) — corpo, UI, labels
- **JetBrains Mono** (microcopy, 400-700) — labels técnicas, códigos, badges "// key", "// case_01"

**Fontes proibidas** na Bunker Foods: Inter, Montserrat, Poppins, Roboto, Lato, Playfair Display, Open Sans, Raleway, Oswald, Merriweather, Source Sans Pro, Fraunces, Lora. São overused e genéricas.

Escala tipográfica fluida disponível via `--fs-xs` até `--fs-hero`, todas com `clamp()` pra responsividade automática.

---

## DNA visual

1. **Eyebrows com `// prefix`** — labels de seção sempre em JetBrains Mono, uppercase, letter-spacing 0.12em, com prefixo `// ` em laranja (ex: `// cases reais`, `// case_01`). Ver `.section__eyebrow`.

2. **Cursor blink `_` no final de palavra destacada** — herdado da logo (`bunker_`), aplicado via pseudo-element `::after` em `.hero__headline .accent` e `.cta-final__title .accent`.

3. **Stat block "terminal"** — grid de métricas com borders finas, background com backdrop-blur, keys em mono `// key_01`, valores em Bricolage 800. Ver `.stat-block`.

4. **Pilares e cards com badge `// pilar 01`** — monotipo reforçando o ar técnico. Ver `.pillar__badge`, `.case-card__key`.

5. **Box dashed laranja** — usado no "connector" dos pilares e no reforço final do CTA. Ver `.pillars__connector`, `.cta-final__reinforce`.

6. **Seções alternadas**: `.section` (bg cream), `.section--soft` (bg cream-soft), `.section--dark` (bg brown-deep). Sempre respeitar ritmo visual: light / soft / dark.

---

## Componentes principais

Ver `styleguide.html` pra visualização viva. Lista rápida:

- **Botões:** `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--dark`
- **Barra fixa de qualificação:** `.topbar` com `.topbar__main` + `.topbar__sub`
- **Header com logo:** `.site-header` + `.brand` + `.brand__name` + `.brand__tagline`
- **Hero com VSL:** `.hero` + `.hero__grid` + `.hero__top` + `.hero__bottom` + `.hero__right` + `.hero__canvas`
- **Stat block:** `.stat-block` + `.stat-block__cell` + `.stat-block__key/value/label`
- **VSL frame:** `.vsl` + `.vsl__frame` (aspect 4/5, iframe pronto)
- **Logos carrossel:** `.logos` + `.logos__viewport` + `.logos__track` + `.logos__item`
- **Pain points:** `.pain` + `.pain__list` + `.pain__item` + `.pain__num` + `.pain__body`
- **Solução editorial:** `.solution__grid` + `.solution__index` + `.solution__body` + `.solution__highlight`
- **Pilares (3 cards):** `.pillars__grid` + `.pillar` + `.pillar__icon/title/sub/text` + `.pillars__connector`
- **Benefícios:** `.benefits` + `.benefit`
- **Cases + Stats:** `.cases__grid` + `.case-card` + `.stats-row`
- **Diagnóstico:** `.diagnostic__steps` + `.diagnostic__step` + `.diagnostic__guarantee`
- **Sobre founder:** `.about__grid` + `.about__photo-frame` + `.about__quote`
- **FAQ accordion:** `.faq__list` + `.faq__item` (usa `<details>` nativo)
- **CTA final:** `.cta-final` + `.cta-final__wrap` + `.cta-final__reinforce`
- **Footer compliance:** `.footer` + `.footer__grid` + `.footer__col`

---

## Rules pra Claude Code (quando usar o DS)

Quando for montar uma landing nova da Bunker Foods:

1. **Sempre** importar `tokens.css` antes de `components.css`
2. **Sempre** carregar as 3 fontes do Google Fonts no `<head>`
3. **Sempre** usar a paleta oficial (marrom, laranja, vermelho, creme)
4. **Nunca** usar as fontes proibidas listadas acima
5. **Nunca** prometer resultado em 30 dias ou "explosão" no conteúdo
6. **Nunca** tratar o dono de restaurante como vilão — o vilão é sempre a agência generalista anterior
7. **Reutilizar** componentes existentes antes de criar novos
8. **Manter** o ritmo light / soft / dark nas seções alternadas

---

## Roadmap

- `v1.0.0` · lançamento inicial com tokens + componentes extraídos de restaurantelucrativo.adsbunker.com
- `v1.1.0` · templates de seções completas (hero-tech, hero-editorial, pillars-3col) como snippets HTML
- `v1.2.0` · dark mode opcional (`[data-theme="dark"]`)
- `v2.0.0` · tokens em custom properties com `@property` pra animações mais suaves

---

## Changelog

### v1.0.0 · 2026-04-15
- Extração inicial do projeto `bunker-foods-restaurante-lucrativo`
- 13 tokens de paleta, 10 tokens tipográficos, 12 tokens de espaçamento
- 20+ componentes incluindo hero, pillars, cases, faq, cta-final, footer
- Style guide visual em `styleguide.html`
