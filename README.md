# Bunker Food · Design system

O pacote **v2.2.0** implementa o **DS v3 do Figma** para a frente de restaurantes. A entrada para páginas, relatórios e painéis é `food.css`. Abra o [guia visual](styleguide.html) para ver as aplicações, baixar os vetores e escolher uma das 12 ilustrações. Os componentes de painel e de site estão no [guia de interface](interface.html).

## Instalação

Clone o repositório por HTTPS. Execute o instalador a partir da cópia local e informe a pasta do seu projeto.

```sh
git clone https://github.com/germanosouza49-beep/bunker-foods-design-system.git
bash bunker-foods-design-system/sync.sh v2.2.0 ./meu-projeto
```

```html
<link rel="stylesheet" href="./food.css">
<img src="./marca/principal.svg" alt="Bunker Food" width="160">
```

O instalador leva o CSS, as fontes locais com as licenças, os logos, os ícones, as ilustrações, os scripts de interface (`js/`) e os modelos de painel e de site (`modelos/`). Preserve os caminhos relativos. As landings antigas podem continuar na [tag v1.0.0](https://github.com/germanosouza49-beep/bunker-foods-design-system/tree/v1.0.0), que preserva o guia de componentes das landings ou usar o par original `tokens.css` e `components.css`. Ao migrar, substitua esses dois imports por `food.css` e use os componentes do guia.

## Interface: painéis e sites

Desde a v2.2.0, a Food tem os mesmos componentes de interface do design system da Bunker, com a mesma marcação e as mesmas classes, adaptados ao KV claro. A Bunker roxa fez o desenho a partir de Carbon, Polaris, Material 3, Tremor e do Simple Design System do Figma. A Food troca cor, fundo e logo e segue a sua regra de botão em pílula.

```html
<link rel="stylesheet" href="./food.css">          <!-- já traz a interface -->
<link rel="stylesheet" href="./css/site.css">      <!-- só em sites -->
<script src="./js/icones.js"></script>
<script src="./js/interface.js" defer></script>
```

| Arquivo | Conteúdo |
|---|---|
| [`css/interface-ponte.css`](css/interface-ponte.css) | Converte as cores da Food nas variáveis semânticas dos componentes. |
| [`css/interface.css`](css/interface.css) | Botões, campos, navegação, estrutura de app, KPI, tabela, status, progresso, avatar, vazio, esqueleto, gráfico, alerta, aviso, modal, painel lateral, etapas, envio de arquivo e calendário. |
| [`css/site.css`](css/site.css) | Topo, hero com ilustração, logos, recursos, números, casos, depoimentos, planos, perguntas, diagnóstico, chamada final e rodapé. |
| [`js/interface.js`](js/interface.js) | Abas, segmentado, ordenação e seleção de tabela, modal, painel lateral, avisos (`window.bunkerAviso`), menus, calendário, envio de arquivo e legenda de gráfico. Sem dependências. |
| [`js/icones.js`](js/icones.js) e [`marca/icones/`](marca/icones/) | 35 ícones derivados do Lucide (ISC), com traço de 1,5. Use `<svg class="icone"><use href="#i-busca"/></svg>`. A licença está em `marca/icones/LICENCA-LUCIDE.txt`. |
| [`interface.html`](interface.html), [`modelos/app/`](modelos/app/index.html), [`modelos/site/`](modelos/site/index.html) | Guia dos componentes, painel de restaurante e site de exemplo, com dados ilustrativos. |

**Regras da Food na interface**

- **Fundos.** Creme é o padrão, e o pêssego alterna com ele. O laranja fica para o hero e para a chamada final. Os componentes também funcionam dentro de `.fundo-pessego` e `.fundo-laranja`. No laranja, o destaque vira creme, como a tarja. Não há fundo escuro nem Camadas.
- **Botões.** Mantêm a pílula, o Archivo e a borda marrom da Food. O principal é laranja com texto marrom, e o hover passa para damasco. Os tamanhos são G 48, M 40 e P 32. As variantes são `--contorno`, `--texto` e `--perigo`.
- **Cantos.** A pílula aparece em botão, busca, status, segmentado, chave, paginação e avatar. Campos usam 12 px de canto; cartões, menus, modal e calendário usam 16 px.
- **Superfície.** Campos, cartões, tabela, menus e modal são brancos sobre creme.
- **Seleção.** Caixa, chave, segmento, página atual e dia escolhido ficam laranja, com contorno e marca em marrom. A cor nunca é o único sinal.
- **Números.** O valor do KPI e do indicador fica em marrom. O laranja marca o cartão de destaque com uma faixa no topo. O número dos casos usa tijolo.
- **Ilustração.** No hero, a ilustração de `elementos/` ocupa uma coluna própria e nunca passa atrás do título, do apoio, dos botões ou da prova. No celular, ela desce para depois do texto. Pode haver um cartão `.vidro` sobre a ilustração.
- **Dados.** Todo número de exemplo leva a marca "dado ilustrativo". Os preços aparecem como "R$ 0.000", e os casos não identificam o restaurante.

**Mapa de cores da ponte**

O contraste segue a WCAG 2.1 e foi medido no navegador. Texto precisa de 4,5:1 ou mais. Indicadores finos e bordas de campo precisam de 3:1 ou mais.

| Variável | Creme e pêssego | Laranja | Contraste |
|---|---|---|---|
| `--fundo` | creme `#F9F5F0` · pêssego `#FFE8D2` | laranja `#ED7D2D` | — |
| `--texto` | marrom `#2D1810` | marrom | 15,48 creme · 14,18 pêssego · 6,06 laranja |
| `--texto-apoio`, `--texto-secundario`, `--texto-meta` | terra `#6B5B4F` | marrom | 5,98 creme · 5,48 pêssego · 6,49 branco |
| `--superficie` | branco `#FFFFFF` | branco | — |
| `--destaque` | laranja `#ED7D2D` | creme `#F9F5F0` | uso em fundo de botão, tarja e seleção |
| `--sobre-destaque` | marrom | marrom | 6,06 sobre laranja · 15,48 sobre creme |
| `--destaque-texto` (texto pequeno colorido, links) | tijolo `#8B4310` | marrom | 6,65 creme · 6,10 pêssego · 7,22 branco |
| `--destaque-forte` (aba ativa, barra lateral, linha de gráfico) | `#C9621B` | marrom | 3,69 creme · 3,38 pêssego (mínimo 3:1) |
| `--destaque-hover` / `--destaque-pressionado` | damasco `#F4A565` / pêssego | branco / pêssego | marrom sobre damasco 8,34 |
| `--contorno-neutro` (borda de campo, caixa, status neutro) | terra | marrom | 6,49 sobre branco |
| `--linha` (fios decorativos) | kraft `#C9B59E` | marrom a 30% | decorativo |
| `--estado-positivo` | `#26663A` | — | 6,36 creme · 5,82 pêssego · 6,90 branco |
| `--estado-atencao` | `#6E5600` | — | 6,46 creme · 5,92 pêssego · 7,01 branco |
| `--estado-negativo` | `#A3262A` | — | 6,75 creme · 6,18 pêssego · 7,32 branco |
| `--grafico-serie` / `--grafico-area` | `#C9621B` / laranja a 14% | marrom / marrom a 12% | — |
| `--avatar-fundo` / `--avatar-texto` | damasco / marrom | creme / marrom | 8,34 |

No status, o texto fica sobre a própria cor a 12%. O menor valor é 4,91, no status positivo sobre pêssego. Nos três HTML novos, o menor contraste de texto é 4,73, no contador do item ativo da barra lateral. Os estados não passam sobre o laranja, por isso ficam nos fundos claros ou na superfície branca. Em `food.css`, `--meta` é a fonte Archivo. A cor de rótulo é `--texto-meta`.

**Diferenças em relação à Bunker roxa**

- O botão é uma pílula com Archivo e borda marrom, não um retângulo com Poppins Medium. Botão de ícone, paginação e dias do calendário são redondos.
- Campos e cartões têm cantos de 12 e 16 px. Cartões, tabela, planos e casos usam superfície branca, e não só o contorno sobre o preto.
- O laranja marca seleção e destaque com contorno marrom. Para indicadores finos, usa o `#C9621B`, porque o laranja puro tem 2,56:1 sobre o creme.
- O número do KPI e do indicador fica em marrom, e não na cor da marca.
- O hero tem uma ilustração em coluna própria, e não Camadas. O fechamento é laranja, e não claro.
- No site, as faixas alternam fundos e não usam fio entre elas. Recursos, números e perguntas usam o fio marrom de 2 px da Food.
- Ficaram de fora o tema escuro, o tema papel, as Camadas, o roxo fixo e a dica (`js/dica.js`).
- Os SVGs de ícone foram regenerados como XML válido, com traço de 1,5. O mês do calendário só tem a primeira letra maiúscula.

## Identidade

- **Cor e ritmo.** Creme e pêssego alternam com laranja. Nas apresentações, use laranja na capa e a cada quatro slides. Texto em marrom, apoio em terra nas superfícies claras. No fundo laranja, a tarja é creme. As variáveis sociais de fundo café também existem no arquivo-mestre. O guia de 26/11 e a seção 10 especificam o KV claro como padrão atual.
- **Tipografia.** Space Grotesk Light para títulos e números, Poppins para texto e Archivo para rótulos. As 23 classes de [tipografia](css/tipografia.css) preservam os tamanhos do formato original. Os tamanhos fluidos do CSS principal são adaptações para navegador.
- **Logo.** Principal sobre creme ou pêssego, mono marrom sobre laranja, negativo sobre foto escura. O manual fornece também mono branco e ícone. As cores internas dos vetores são próprias do logo.
- **Elementos.** Os 12 PNGs têm transparência e vêm da página ELEMENTOS. Use até uma ilustração em card único e até duas por carrossel. Posicione o objeto fora da área de leitura do título. Os planos chapados têm degradê e granulado fino.
- **Vidro.** Um ou dois controles sobre ilustração ou foto. Clear (`.vidro`) é o padrão para pílulas e cartões de dados. Regular (`.vidro.vidro--regular`) aumenta a opacidade para texto corrido longo. Proeminente (`.vidro.vidro--proeminente`) destaca uma única ação em laranja. O [guia visual](styleguide.html#vidro) demonstra as três aproximações em CSS. Nas artes do Figma, use instâncias da página LIQUID GLASS · BASE APPLE. Em foto de fundo, a variante `.sobre-foto` usa texto claro e escurece o vidro.
- **Formatos.** Feed 1080 × 1350 px com margem de 100 px. Story 1080 × 1920 px com 220 px de segurança no topo e 420 na base. Slide 1920 × 1080 px com conteúdo entre y = 170 e 900 e rodapé abaixo. Os modelos de social e comercial continuam editáveis no Figma.

## Fontes de produção

| Arquivo | Uso |
|---|---|
| Design system atual | Biblioteca, variáveis, tipografia, componentes e regras do KV claro. |
| Manual de origem | Vetores oficiais do logo e do ícone. A tipografia vigente está na biblioteca atual. |
| Social · modelos | Posts, stories, carrossel, aplicação de logos e página ELEMENTOS. |
| Institucional | Apresentação da Bunker Food. |
| Programa de Aceleração de Restaurantes | Modelo comercial. Duplique a página PROPOSTA · BUNKER FOOD no Figma para preparar uma proposta. |

Conferência em 28/11/2026. As mudanças por versão estão no [CHANGELOG](CHANGELOG.md). Os arquivos de fonte estão sob SIL Open Font License, incluída em `fontes/`.

O acesso público permite consultar o código. O uso do nome, do logo e da identidade visual por terceiros depende de autorização da Bunker.
