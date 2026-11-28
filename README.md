# Bunker Food · Design system

O pacote **v2.1.0** implementa o **DS v3 do Figma** para a frente de restaurantes. A entrada para páginas, relatórios e painéis é `food.css`. Abra o [guia visual](styleguide.html) para ver as aplicações, baixar os vetores e escolher uma das 12 ilustrações.

## Instalação

Clone o repositório por HTTPS. Execute o instalador a partir da cópia local e informe a pasta do seu projeto.

```sh
git clone https://github.com/germanosouza49-beep/bunker-foods-design-system.git
bash bunker-foods-design-system/sync.sh v2.1.0 ./meu-projeto
```

```html
<link rel="stylesheet" href="./food.css">
<img src="./marca/principal.svg" alt="Bunker Food" width="160">
```

O instalador leva o CSS, as fontes locais com as licenças, os logos e as ilustrações. Preserve os caminhos relativos. As landings antigas podem continuar na [tag v1.0.0](https://github.com/germanosouza49-beep/bunker-foods-design-system/tree/v1.0.0), que preserva o guia de componentes das landings ou usar o par original `tokens.css` e `components.css`. Ao migrar, substitua esses dois imports por `food.css` e use os componentes do guia.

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

Conferência em 28/11/2026. Os arquivos de fonte estão sob SIL Open Font License, incluída em `fontes/`.

O acesso público permite consultar o código. O uso do nome, do logo e da identidade visual por terceiros depende de autorização da Bunker.
