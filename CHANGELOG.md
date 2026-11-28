# Changelog

## v2.2.0 · 28/11/2026

### Adicionado

- Componentes de interface para painéis e aplicativos em `css/interface.css`, com a mesma marcação do design system da Bunker e adaptados ao KV claro da Food. Incluem botões, campos, navegação, estrutura de app, KPI, tabela com ordenação e seleção, status, progresso, avatar, estado vazio, esqueleto, gráfico interativo, alerta, aviso, modal, painel lateral, etapas, envio de arquivo e calendário.
- Ponte de variáveis em `css/interface-ponte.css`, que converte as cores da Food nas variáveis semânticas dos componentes, com estados acessíveis sobre creme, pêssego e branco.
- Blocos de site em `css/site.css`: topo, hero com ilustração, logos, recursos, números, casos, depoimentos, planos, perguntas, diagnóstico, chamada final e rodapé.
- Comportamento sem dependências em `js/interface.js` e ícones injetados por `js/icones.js`.
- 35 ícones Lucide (ISC) em `marca/icones/`, com traço de 1,5, `sprite.svg` e licença.
- Guia `interface.html`, ligado ao `styleguide.html`, e os modelos `modelos/app/index.html` e `modelos/site/index.html`, com dados ilustrativos.

### Alterado

- `food.css` importa `css/interface-ponte.css` e `css/interface.css`. As classes que já existiam mantêm o visual. `.botao` recebe tamanhos, variantes e hover em damasco.
- `sync.sh` passa a usar `v2.2.0` como padrão e copia também `js/` e `modelos/`, quando existirem na versão.

## v2.1.0

- Variantes Liquid Glass da Food e demonstração no guia visual.

## v2.0.0

- Design system Food (DS v3 do Figma), com fontes locais, logos e ilustrações.

## v1.0.0

- Biblioteca legada das landings (`tokens.css` e `components.css`).
