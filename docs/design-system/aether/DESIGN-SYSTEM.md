# AETHER Design System — Celestial Atelier & Kinetic Architecture

**AETHER** é uma síntese original criada a partir da fusão dos dois Design Systems fornecidos:

| Dimensão | Origem A — **New Era** | Origem B — **NOIR Luxury Fragrance** | Síntese — **AETHER** |
|---|---|---|---|
| **Atmosfera & Cores** | Void `#030305`, branco puro `#fff`, aurora coral (`#ffa091`) ↔ azul elétrico (`#8da9fc`) | Obsidiana quente `#040302`, osso `#ede3d1`, ouro derretido `#e8b25a`, 3 expressões (NOIR / EMBER / VEIL) | **Void Obsidiana** (`#050406`), **Osso Alabastro** (`#f0e8dc`) + eixo tri-espectral **Ouro ↔ Coral ↔ Cobalto**, com **3 Reinos Cromáticos ao vivo** (`AETHER`, `SOLSTICE`, `ECLIPSE`) que re-tingem CSS e shaders WebGL juntos |
| **Tipografia** | `Assistant` display (`-0.03em`), `Inter` funcional, máscara `.text-fade-trailing`, números em gradiente | `Cinzel` serif monumental, `Jost` editorial com tracking amplo (`.28em–.5em`), algarismos romanos, texto vazado (`-webkit-text-stroke`) | **4 vozes harmonizadas**: `Cinzel` monumental com cascata de blur por letra + `Assistant` para métricas em gradiente tri-espectral + `Jost` editorial + `Inter` para controles |
| **Superfícies & Geometria** | Pílulas de vidro fosco (`9999px`), anel animado 1px (`mask-composite: exclude`), cards 3D `rounded-3xl` | Precisão arquitetônica (`0px/10px`), cantoneiras douradas `14px`, miras de registro `9px`, livro **Folio 3D** costurado com sheen por ponteiro | **Vidro Arquitetônico**: cabeçalho de vidro fumê com anel shimmer animado, cards orbitais de vidro com cantoneiras douradas, e Folio 3D interativo com placas astrolábicas |
| **Motor WebGL & Motion** | Campo de partículas 3D em 5 atos (Sphere Ring → DNA Helix → Wave → Singularity → Galaxy) + flash Big-Bang + molas spring | Cena WebGL de eclipse/fumaça, wordmark cáustico em WebGL no rodapé, barra dourada `scaleX(0→1)`, contadores deslizantes e gaveta 3D | **Motor WebGL nativo unificado** (2 passes: shader de Aurora + Corona de Eclipse + 14.000 partículas 3D morfológicas em 5 atos) + **Wordmark Cáustico Aurora** + **Gaveta Astrolabe 3D** |

---

## Como abrir

Abra diretamente no navegador via `file://` (não precisa de servidor local nem build):

```text
design-system.html
```

- **`#overview`** — Experiência editorial interativa em 5 atos sincronizados com o scroll e o palco WebGL 3D.
- **`#components`** — Catálogo completo com 12 grupos de fundações e componentes ao vivo, sidebar fixa e janelas transparentes sobre o palco WebGL real.
- **Reinos Cromáticos (`I · II · III`)** — Alterne entre `AETHER`, `SOLSTICE` e `ECLIPSE` no cabeçalho, no Folio ou na gaveta `ATELIER`.
- **Gaveta `ATELIER`** — Permite alternar *Aurora Bloom* e *Kinetic Drift* em tempo real no WebGL, gerenciar edições com stepper deslizante e copiar os CSS tokens do reino ativo.

---

## Estrutura de Arquivos

```text
aether-design-system/
├── design-system.html          # Entrada principal (Overview + Components + Astrolabe Drawer)
├── DESIGN-SYSTEM.md            # Documentação da fusão e arquitetura
└── assets/
    ├── css/
    │   ├── tokens.css          # Variáveis CSS + 3 Reinos Cromáticos
    │   ├── components.css      # Estilos reutilizáveis dos componentes híbridos
    │   └── catalog.css         # Layout do Overview (5 atos) e Catálogo (12 grupos)
    └── js/
        ├── webgl-stage.js      # Motor WebGL nativo (Aurora + Eclipse + 14k partículas 3D)
        ├── wordmark-gl.js      # Shader WebGL cáustico interativo no wordmark AETHER
        └── app.js              # Roteador, coreografia de scroll, Folio 3D, órbita e controles
```
