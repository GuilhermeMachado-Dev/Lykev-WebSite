# LYKEV — Crônicas de Talus

Vitrine editorial do Volume I, de Guilherme Machado. O ponto de entrada principal é `index.html`; a identidade visual existente e o catálogo em `docs/design-system/index.html` são as referências para mudanças futuras.

## Executar localmente

Sirva a raiz do projeto por HTTP e abra `/index.html`. Para validação completa da rolagem do vídeo, use um servidor estático com suporte a requisições HTTP `Range` (por exemplo, `npx serve` ou servidor Node/Nginx com Byte Ranges):

```powershell
npx serve .
```

O protocolo `file://` pode limitar o funcionamento do vídeo e do `<canvas>`. Não há etapa de build ou bundler no projeto.

## Estrutura do projeto

```text
LykevC/
├── index.html                  # Estrutura semântica HTML da vitrine
├── AGENTS.md                   # Diretrizes permanentes e fluxo de desenvolvimento
├── README.md                   # Documentação do projeto
├── CHANGELOG.md                # Histórico de versões e entregas
├── .gitignore                  # Regras de arquivos ignorados pelo Git
├── css/
│   ├── tokens.css              # @font-face e variáveis :root (cores, fontes, curvas)
│   ├── base.css                # Reset, tipografia base e acessibilidade
│   ├── hero.css                # Abertura sticky, astrolábio, livro e controles de etapa
│   ├── sections.css            # Capítulos, história, vínculos, Talus, prévia, livro e autor
│   └── theme.css               # Acabamento Aether, partículas de leitura e retratos v0.2.0
├── js/
│   ├── config.js               # Objeto LYKEV (mídia, tempos, paradas e URL de checkout)
│   ├── layout.js               # Ajuste imediato de layout compacto e percurso (--track)
│   ├── book-outlines.js        # Polígonos de recorte dos 360 quadros do livro (24 fps)
│   ├── particles.js            # Brasas da abertura e poeira dourada do fundo de leitura
│   ├── ui.js                   # Diálogos, revelações, reflexo dos cartões e navegação
│   └── hero-video.js           # Vídeo guiado por rolagem, GSAP/fallback nativo e canvas
├── assets/
│   ├── fonts/                  # Fontes locais consolidadas + licenças em fonts/licenses/
│   ├── images/                 # Capa, fallback, paisagens e retratos WebP responsivos
│   └── video/                  # Vídeo principal de rolagem e vídeo de contingência
└── docs/
    └── design-system/          # Catálogo visual enxuto de referência (index.html)
```

## Dependências e identidade

O site principal carrega GSAP e ScrollTrigger **3.13.0** via jsDelivr com fallback nativo caso a CDN falhe. Todas as fontes utilizadas em produção estão centralizadas em `assets/fonts/`: Cormorant Garamond, Jost, Cinzel, Google Sans Flex e IBM Plex Mono (com as licenças OFL disponíveis em `assets/fonts/licenses/`).

O Design System utiliza fundo obsidiana, texto marfim/areia e acentos dourados, tipografia editorial, ornamentos e atmosfera de fantasia. Os tokens aplicados no site estão em `css/tokens.css`; o catálogo em `docs/design-system/index.html` é referência visual isolada e não é importado em produção.

## Mídia em produção

| Arquivo | Uso |
| --- | --- |
| `assets/video/livro-lykev-scroll.mp4` | Vídeo principal da abertura (24 fps, ~27,3 MB). |
| `assets/video/livro-lykev-fallback.mp4` | Vídeo alternativo configurado em `LYKEV.original`. |
| `assets/images/capa-lykev.jpg` | Poster da abertura e capa na seção do livro. |
| `assets/images/capa-fallback.webp` | Contingência estática caso a capa principal falhe. |
| `assets/images/talus-hero.webp` | Paisagem de fundo da abertura (WebP otimizado). |
| `assets/images/talus-atmosfera.webp` | Paisagem na seção Talus e fundo da seção Lykev. |
| `assets/images/retratos/*-{360,720}.webp` | Cinco retratos aprovados em 3:4 com seleção responsiva por `srcset`. |
| `assets/images/grimorio/grimorio-fechado-{720,1280}.webp` | Ilustração do Grimório Marcial Sadreen fechado em 16:9 na seção `#grimorio`. |
| `assets/images/percepcao/*-{720,1280}.webp` | Três manifestações espectrais em 16:9 (Alegria, Afeto e Surpresa) na seção “Pelo olhar de Lykev”. |

## Pendências e próximos passos

- Definir a URL real de compra em `js/config.js` (`LYKEV.checkout`), disponibilizar trecho de leitura aprovado e confirmar título provisório (“O Legado de Sangue”) e capa final.
- Validar visualmente em navegadores e dispositivos reais (desktop, mobile, Safari/Firefox e `prefers-reduced-motion`).
- Avaliar otimização do vídeo de abertura (~27,3 MB) preservando o alinhamento dos contornos em `js/book-outlines.js`.

O Notion é a fonte oficial do cânone da obra; confira informações narrativas e aprovações antes de publicar alterações de conteúdo.
