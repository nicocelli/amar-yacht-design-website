# A·MAR Yacht Design — site

Site institucional da **A·MAR Yacht Design**, estúdio de design de interiores náuticos, refit e
personalização de embarcações (Jessica Zancanella — Santa Catarina, Brasil).

Site em português, inglês, espanhol e italiano, 100% estático, hospedado em **Cloudflare Workers**.

## Stack

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | Astro 7 | Gera HTML estático puro; praticamente zero JS no cliente |
| Estilo | Tailwind CSS v4 (`@theme`) | Paleta e tipografia da marca como tokens |
| Imagens | `astro:assets` + sharp | AVIF/WebP responsivos no build |
| Fontes | woff2 self-hosted (`public/fonts`) | Sem requisição externa, sem CDN de terceiros |
| Deploy | Cloudflare Workers (assets estáticos) | Mesmo padrão do `criticalskillsjobs.com` |

Requer **Node ≥ 22.12** (`.nvmrc` fixa a 22.22.3).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + build → dist/
npm run preview    # serve o dist/
```

## Estrutura

```
src/
  i18n/                   Textos do site, um arquivo por idioma (pt, en, es, it)
  data/site.ts            O que não se traduz: contatos, nome da marca, estaleiros
  styles/global.css       @font-face, tokens (@theme) e utilitários da marca
  layouts/Base.astro      <head>, SEO, JSON-LD, observer de scroll
  components/
    Wordmark.astro        Lockup A·MAR em texto real
    SectionHead.astro     Versalete + título
    PhotoSlot.astro       Slot de fotografia com placeholder da paleta
    Nav.astro / Footer.astro
    sections/             Hero, Sobre, Interiores, Refit, Metodo, Parcerias, Contato
  views/                  As páginas em si, iguais para todos os idiomas
  pages/                  Só os endereços: português na raiz, os demais em pages/[lang]
  pages/404.astro
public/fonts/             4 woff2 (latin + latin-ext) — ver "Tipografia"
brand/                    Material original da marca (deck, moodboard, paleta)
```

Todo o conteúdo editorial vem de `src/i18n` — mudar um serviço ou um item de refit é editar um
texto, não um componente. Telefone, e-mail e Instagram ficam em `src/data/site.ts`.

## Idiomas

| Idioma | Endereço | Textos |
|---|---|---|
| Português (referência) | `/` | `src/i18n/pt.ts` |
| Inglês (grafia americana) | `/en` | `src/i18n/en.ts` |
| Espanhol | `/es` | `src/i18n/es.ts` |
| Italiano | `/it` | `src/i18n/it.ts` |

- Ao mudar um texto em `pt.ts`, mude também nos outros três. Texto novo que falte em algum
  idioma faz o `npm run build` falhar; texto antigo que ficou desatualizado, não.
- Artigos e projetos: a tradução tem o **mesmo nome de arquivo** do original, dentro da pasta do
  idioma (`src/content/blog/en/refit-de-lancha.md`). Ver `docs/blog.md`.
- O seletor fica na barra e no rodapé e leva à mesma página no outro idioma. Não há
  redirecionamento automático: o visitante escolhe.
- Cada página declara as traduções ao Google com `hreflang` (`Base.astro`).
- Cada idioma tem sua imagem de compartilhamento: `public/og.png`, `og-en.png`, `og-es.png`, `og-it.png`.

## Identidade aplicada

Paleta oficial, exposta como tokens Tailwind (`bg-ocean`, `text-limestone`, …):

| Token | Hex | Uso |
|---|---|---|
| `limestone` | `#F6F4EF` | Fundo base |
| `sand` | `#E7E1D6` | Faixas alternadas |
| `taupe` | `#B9B2A6` | Filetes e bordas |
| `oak` | `#D2C4AC` | Campo de madeira/driftwood |
| `graphite` | `#33363A` | Texto corrido |
| `sage` | `#8FA08E` | Acento sobre fundo escuro |
| `ocean` | `#0E2A3D` | Títulos, seção Refit, rodapé |

### Raios — sem canto vivo

Marcenaria de bordo é curva contínua: interior náutico não tem quina. O raio é
vocabulário da marca, não decoração de componente, então está na escala de tokens:

| Token | Valor | Uso |
|---|---|---|
| `rounded-soft` | 0.75rem | elementos miúdos |
| `rounded-card` | 1.5rem | cartões da grade de serviços |
| `rounded-media` | 2rem | fotos, comparadores, placeholders |
| `rounded-full` | — | botões, etiquetas, avatar, pega do comparador |

Consequência de layout: separadores feitos com `gap-px` sobre um fundo (a malha de
filetes de 1px) **não** convivem com raio. Onde havia essa técnica — grade de serviços
e lista do refit — o desenho mudou para cartões soltos com borda fina e para divisores
simples, que não têm canto nenhum.

O `:focus-visible` não fixa `border-radius`: o contorno acompanha o raio do próprio
elemento, então o foco fica arredondado junto.

### Tipografia

A identidade aplicada (papelaria no Canva) usa **The Seasons** no display e
**Montserrat** no texto.

| Papel | Marca | No site |
|---|---|---|
| Display | The Seasons | Cormorant Garamond Variable (substituta) |
| Texto e UI | Montserrat | **Montserrat Variable** (a mesma da marca) |

Montserrat é livre e está aqui idêntica à da papelaria. The Seasons é comercial
(Nicky Laatz) e não tem licença web contratada; ao licenciar, a troca é só no
`@font-face` e na variável `--font-display`, no topo de `src/styles/global.css`.

> Cormorant desenha diacríticos bem altos. O entrelinhamento dos utilitários
> `display-*` já está calibrado para isso — em português, apertar mais faz o
> acento encostar na linha de cima.

### O lockup e sua escala óptica

`Wordmark.astro` deriva tudo de um único tamanho-base, nas proporções medidas na
papelaria: o subtítulo é **0,185 do corpo do nome**, e o espaçamento entre letras
é aberto até as duas linhas terminarem na mesma largura (**0,88 da largura do
nome**). A terceira linha, quando existe, corre na largura cheia do "A·MAR" e
fica à mesma distância do ponto que o subtítulo — o ponto é o eixo.

A proporção literal, porém, só funciona grande: aplicada à barra de navegação
daria 4,9px de "YACHT DESIGN". Por isso a razão **abre** conforme o lockup
encolhe (0,185 → 0,28) e o espaçamento **fecha** na mesma medida, mantendo os
0,88 em todos os tamanhos. Os valores estão no mapa `escalaSub`.

Duas armadilhas registradas ali: `margin-top` sempre resolve contra o corpo do
próprio elemento, nunca o do pai — por isso o vão até o nome é uma variável por
tamanho. E a terceira linha, por ser irmã do lockup e não filha, precisa da
margem em `vw`, não em `em`.

## Fotografia

A seção **Antes e depois** usa fotografia real de um refit em dois ambientes (salão
principal e cockpit), apresentada em um comparador de máscara arrastável
(`components/Comparador.astro`).

O `<input type="range">` ficou só para teclado e leitor de tela; o ponteiro é tratado
no contêiner, com `setPointerCapture`. O motivo: o Safari do iOS só inicia arraste em
cima do polegar do range, que aqui é invisível — no iPhone o comparador respondia a
toque solto, mas não a arraste. O contêiner leva `touch-action: pan-y`, então o arraste
horizontal é nosso e a rolagem vertical da página continua passando por cima dele.

Cada par é recortado na mesma proporção 4:5, e as larguras servidas são limitadas ao
tamanho do original para nunca ampliar. Os PNGs de 0,7 a 2,4 MB viram WebP de 16 a 120 KB.

A abertura usa `PilhaFotos`: uma coleção empilhada como um maço de cópias impressas.
Em repouso as bordas das cartas de trás aparecem, o que anuncia que há mais de uma foto.
Com o cursor sobre a pilha ela avança sozinha; em telas sem hover, avança devagar
enquanto está visível. Um botão cobrindo a pilha dá o mesmo avanço por clique, toque e
teclado, e carrega o rótulo para leitor de tela. Com `prefers-reduced-motion` nada gira
sozinho e as transições somem, mas o clique continua funcionando.

A separação entre as cartas vem de um `outline` na cor do fundo: invisível contra a
página na carta da frente, e limpo onde elas se sobrepõem.

> **As quatro fotos do hero são provisórias.** Vieram do Pexels (uso comercial livre) só
> para a abertura não ficar vazia. Substituir por fotografia própria — ver
> `src/assets/README.md`.

A seção Refit também usa banco de imagens provisório (`refit-detalhe-teca.jpg`).

O material da apresentação da marca **não** foi usado: é banco de imagens do Canva,
saturado, fora da paleta e sem licença para redistribuição web; os tiles do moodboard
têm ~135px. Por isso a direção geral do site é tipográfica e material, e a fotografia
entra só onde tem função — provar o refit e ambientar a abertura.

Não há mais slots vazios. O `<PhotoSlot>` segue disponível para áreas novas: sem `src`,
ele desenha um campo de cor da paleta com a legenda do enquadramento desejado.

## Luz do dia na abertura

O topo da página inicial muda de tom conforme a hora local de quem visita: **manhã**
(5h–12h) clara, **tarde** (12h–18h) quente em areia e carvalho, **noite** (18h–5h) em
azul-marinho com texto claro. Só o topo muda; o resto do site mantém a alternância de
tons de sempre. Junto mudam a saudação ("Bom dia", "Boa tarde", "Boa noite") e a foto
da frente da pilha (campo `hora` em `colecao`, `sections/Hero.astro`).

O período é marcado em `<html data-hora>` por um script inline no `<head>` (`Base.astro`),
antes da primeira pintura, então a página nunca pisca na cor errada. As cores de cada
período ficam no fim de `src/styles/global.css` (bloco "Luz do dia").

O horizonte "respira": três ondas em SVG sobem e descem num ciclo de 10 s (cerca de 6
por minuto, o ritmo de uma respiração calma), e reflexos de luz derivam devagar atrás
do texto. A animação só roda com o topo na tela; com `prefers-reduced-motion`, tudo fica
parado e só a cor muda.

## Assinatura de marca

`Assinatura.astro` fecha a narrativa do método. A seção é alta e o conteúdo fica
fixo no meio dela; enquanto ela atravessa a tela, a fotografia surge, a marca
surge sobre ela, a fotografia se dissolve no azul deixando o lockup sozinho, e
por fim o lockup também parte.

O script apenas mede a rolagem e escreve duas variáveis CSS (`--pf` para a foto,
`--pm` para a marca) — todo o efeito é CSS. Ele só escuta o scroll enquanto a
seção está por perto. Com `prefers-reduced-motion` ou sem JS, a cena aparece
inteira e estática.

A foto é um retrato 2:3: telas largas e estreitas recortam regiões muito
diferentes, então o `object-position` é separado por breakpoint para o iate e o
horizonte caírem sempre abaixo do lockup.

## Linha editorial

O texto do site vem de duas fontes, nessa ordem de autoridade:

1. **Apresentação oficial da marca** (`brand/`) — define posicionamento, os cinco serviços,
   a lista de refit, os três princípios e a rede de parceiros. Texto preservado literalmente.
2. **Feed do Instagram** (@amaryachtdesign, 16 posts analisados) — define a frase-âncora,
   o gatilho do cliente e o território próprio da marca.

A voz é **"nós"**, por fidelidade à apresentação. O feed usa primeira pessoa do singular
("eu penso", "para mim"); essa divergência é deliberada e foi decidida pela marca.

**Frase-âncora:** "Seu barco pode ser o seu lugar favorito." Está na bio do Instagram e fecha
o post de lançamento. É o fio condutor: abre a página, alimenta a meta description, o slogan
do JSON-LD e a imagem de compartilhamento. Vive em `marca.ancora` (`src/i18n`).

Princípios vindos da análise do feed, a manter em qualquer texto novo:

- Abrir pelo problema ou pelo uso, nunca pela solução ou pelo material
- Vocabulário de sensação: conforto, leveza, acolher, fazer sentido, viver a bordo, durar
- Luxo reenquadrado como "funcionar bem", nunca como caro
- Sem linguagem de venda agressiva, urgência, preço em destaque ou exclamação
- Grafia sempre **A·MAR**, com ponto médio

## Seções fora do ar

`Parcerias` e `Marcas` (a esteira de estaleiros) estão desativadas por decisão da
marca. Os componentes seguem no projeto: para reativar, descomente as duas
chamadas em `src/views/Inicio.astro`, os dois imports no topo do arquivo e a
entrada de Parcerias em `menu` (`src/i18n/index.ts`).

## Faixa de marcas (desativada)

A seção `Marcas.astro` é uma esteira contínua com nomes de estaleiros, definida em
`marcasNauticas` (`src/data/site.ts`).

> **A lista é provisória e precisa de curadoria.** São os estaleiros mais relevantes do
> mercado brasileiro e os líderes globais, levantados em pesquisa — **não** são clientes
> nem parceiros da A·MAR. Por isso o rótulo da seção ("Estaleiros e marcas do mercado
> náutico") descreve o mercado, e não uma relação comercial. Se a lista final passar a
> ser de parceiros ou clientes reais, o rótulo deve mudar junto.

A animação pausa no hover e no foco, e com `prefers-reduced-motion` a faixa vira uma
lista rolável na horizontal em vez de se mover sozinha.

## Contato / conversão

Não há backend. O formulário monta uma mensagem já formatada e abre o **WhatsApp** —
canal real desse público no Brasil. Nada é armazenado no site, então não há LGPD a tratar
nem endpoint para manter.

Telefone, e-mail e Instagram ficam em `src/data/site.ts` e alimentam a
seção de contato e o rodapé.

## Deploy — Cloudflare

`wrangler.jsonc` publica **apenas `./dist`**, então a raiz do repo (incluindo `brand/` e `.git/`)
nunca vai para a CDN.

```bash
npm run deploy      # wrangler deploy (o build roda sozinho, ver abaixo)
```

O `wrangler.jsonc` declara `build.command`, então o `wrangler deploy` gera o `dist`
antes de publicar. Isso mantém o repositório autossuficiente: o deploy funciona
mesmo com o campo **Build command** do Cloudflare vazio, e um deploy local nunca
publica um build velho.

Para Workers Builds (deploy automático a cada push na `main`):

1. Workers & Pages → Create → Workers → conectar este repositório
2. Deploy command: `npx wrangler deploy` (o build vem junto, via `build.command`)
3. O Node sai do `.nvmrc`; se a imagem de build ignorar, defina
   `NODE_VERSION = 22.22.3` nas variáveis de build

### Domínio

**`amaryacht.design`** — já configurado em `wrangler.jsonc` (apex + `www`) e em `SITE_URL`
(`src/data/site.ts`), que alimenta canonical, OG, sitemap e `robots.txt`.

O `custom_domain` exige que a zona `amaryacht.design` esteja na mesma conta Cloudflare; o
registro DNS é criado automaticamente no primeiro `wrangler deploy`.

> Apex e `www` servem o mesmo conteúdo. O `<link rel="canonical">` aponta sempre para o apex,
> então não há conteúdo duplicado para o Google. Se preferir um redirecionamento de verdade,
> remova a rota `www` e crie uma **Redirect Rule** (`www.amaryacht.design/*` → `https://amaryacht.design/$1`, 301).

### Antes de publicar

- [ ] Substituir os `PhotoSlot` por fotografia real
- [ ] Regerar `public/og*.png` se a chamada principal mudar

## Acessibilidade

Idioma declarado em cada página, skip link, foco visível, `prefers-reduced-motion` respeitado (as revelações de
scroll são desligadas e o conteúdo nasce visível), menu mobile operável por teclado com `Esc`,
e contraste de texto verificado — o taupe da paleta é usado só em filetes e bordas, nunca em
texto, onde entra o `--color-ink-muted`.
