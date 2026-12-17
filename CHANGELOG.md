# Changelog

As alterações relevantes serão registradas por versão. A versão 0.1.0 estabelece o estado existente como referência; não representa uma publicação ou tag Git automaticamente.

## [0.3.0] — 2026-12-17

### Revisão completa da jornada — 2026-12-17

- Revisada a v0.3.0 completa na branch `feature/story-immersion` sem ampliação de escopo. Confirmado via `git diff` contra `develop` que `css/hero.css`, `css/base.css`, `css/tokens.css`, `js/config.js`, `js/layout.js`, `js/book-outlines.js`, `js/particles.js`, `assets/images/retratos/` e `assets/video/` permanecem inalterados.
- **Correções aplicadas na revisão:**
  - Ajustada a largura máxima de `.perception-panel` para `880 px` (melhor enquadramento vertical em telas `1366×768`), mantidos os três botões em linha única em `360 px` (empilhamento apenas abaixo de `340 px`) e elevada a altura mínima de `.perception-caption` no celular para `136 px`, eliminando uma variação de `13 px` detectada em `390 px`.
  - Reposicionados os `<script defer>` locais (`book-outlines.js`, `particles.js`, `ui.js`, `hero-video.js`) antes dos scripts da CDN do GSAP em `index.html`, garantindo ativação imediata das abas, diálogos e `prefers-reduced-motion` sem depender do tempo de resposta da CDN (preservando o upgrade automático do GSAP no evento `load`).
- **Verificações executadas (Chrome headless via CDP sobre servidor HTTP local com suporte a `Range`):**
  - Viewports `1366×820`, `768×1024`, `390×844` e `360×800`: **0 erros de JS**, **0 erros de console**, **0 HTTP 404**, **0 rolagem horizontal** e **0 px de salto vertical** ao alternar entre Alegria, Afeto e Surpresa (`[705,705,705]`, `[586,586,586]`, `[398,398,398]` e `[381,381,381]`).
  - Hero e vídeo de rolagem preservados (`duration = 15 s`, avanço validado até `4,27 s` com pintura no `<canvas>`), 5 retratos da v0.2.0 carregados sem erros, Grimório fechado sem controle de abertura (lado a lado em `1366 px` e empilhado em `768`/`390`/`360 px`), prévia e aquisição acessíveis via `.chapter-nav` e diálogos abrindo/fechando normalmente.
  - Teclado (`ArrowRight`, `End`, `Home` com foco e painéis sincronizados), `prefers-reduced-motion: reduce` (`hero.static`, `opacity: 1`, `animationName: none`) e leitura com JavaScript desabilitado (`opacity: 1`, estado inicial Alegria visível) aprovados; capturas inspecionadas visualmente em `1366` e `360 px`.
- **Pendências remanescentes:** validação em dispositivos físicos (toque real), Safari/Firefox e aprovação final do autor antes do encerramento da v0.3.0 (nenhuma publicação, merge ou tag criada).

### Seção “Grimório Marcial Sadreen” — 2026-12-17

- Adicionada a seção compacta `#grimorio` (“Grimório Marcial Sadreen”) imediatamente após a quarta dobra (`#talus`) e antes de `#percepcao`, criando continuidade direta com a herança Sadreen e separando visualmente o Grimório fechado de `#previa` e `#livro`. Renumerados os rótulos editoriais subsequentes (`05`–`09`).
- Composição compacta em duas colunas no desktop (texto à esquerda e imagem à direita, alternando com `#talus`) e empilhada no celular (`<= 650px`, imagem acima do texto), fechada com `.section-rule` (`#sigil`). Nenhum botão sem destino foi criado.
- Geradas duas cópias locais otimizadas em `assets/images/grimorio/` (`grimorio-fechado-720.webp` de 45,1 KB e `grimorio-fechado-1280.webp` de 127,1 KB, WebP qualidade 87, total de 172,2 KB) a partir do original `2720×1530` preservado intacto, mantendo a silhueta inteira do livro fechado em 16:9 (`width`/`height`, `srcset`/`sizes`, `loading="lazy"`, `decoding="async"`).
- Preservado integralmente o desenho do livro fechado, sem interação de abertura, sem páginas internas, sem runas/trechos inventados e sem transcrever as inscrições menores da capa em HTML ou texto alternativo.
- Revelação de entrada reaproveita o mecanismo existente `[data-reveal]` (breve, respeita `prefers-reduced-motion` e mantém o conteúdo visível caso o JS falhe). Moldura fina dourada com transição desativada em movimento reduzido.
- **Verificações executadas:** dimensões exatas `1280×720` e `720×405` (`ffprobe`), revisão visual do WebP gerado, auditoria case-sensitive de referências e textos aprovados (incluindo checagem negativa das inscrições menores), testes de clique/teclado das abas da seção seguinte, resposta HTTP local (`200 OK` nos 20 assets testados + `206 Partial Content` no MP4) e `git diff --check`.
- **Limitações desta entrega:** a conferência visual renderizada em navegador real (desktop e celular físico/emulado, toque e teclado em tela) segue pendente da sua revisão local (`npx serve .`) antes do commit (`feat: add Sadreen grimoire section`) e do Passo 10 (revisão completa da jornada).

### Seção “Pelo olhar de Lykev” — 2026-12-17

- Adicionada a seção editorial `#percepcao` (“Pelo olhar de Lykev”) logo após a quarta dobra (`#talus`) e antes de `#previa`, preservando integralmente a hero, o vídeo controlado pela rolagem, os retratos da v0.2.0 e a experiência até a quarta dobra. Renumerados os rótulos editoriais subsequentes (`06`–`08`).
- Implementado painel único (`.perception-panel`) com três botões identificados por texto (**Alegria**, **Afeto**, **Surpresa**) no padrão de abas WAI-ARIA (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby` e `tabindex` rotativo), mantendo no máximo uma manifestação ativa por vez e estado inicial legível (Alegria) mesmo sem interação.
- Suporte completo a clique, toque e teclado (`ArrowLeft`, `ArrowRight`, `Home` e `End` com troca de foco e ativação), foco visível e estado selecionado perceptível além da cor (borda dourada sólida, barra indicadora inferior, fundo iluminado, peso tipográfico e anel no marcador).
- Geradas seis cópias locais otimizadas em `assets/images/percepcao/` (`alegria`, `afeto` e `surpresa` em `720×405` e `1280×720`, WebP qualidade 87, total de 177,3 KB) a partir dos originais `2720×1530`, preservando exatamente a proporção 16:9 e as cores canônicas, sem URLs externas/Drive e sem alterar os originais.
- Quadro com `aspect-ratio: 16 / 9`, dimensões explícitas, `srcset`/`sizes`, `loading="lazy"`, decodificação assíncrona e altura mínima estável na legenda para evitar saltos de layout ao alternar. Transição discreta de opacidade desativada em `prefers-reduced-motion`, sem flashes, áudio, carrossel automático ou dependência de WebGL.
- **Verificações executadas:** sintaxe JS (`node --check`), dimensões exatas dos 6 WebP (`ffprobe`), auditoria case-sensitive de todas as referências e textos aprovados, testes funcionais de clique/teclado (`ArrowRight`, `ArrowLeft`, `Home`, `End`, foco e atributos ARIA) e resposta HTTP local (`200 OK` para os 6 WebP e demais assets + `206 Partial Content` em `Range` do MP4).
- **Limitações desta entrega:** a conferência visual em navegador renderizado (desktop e celular físico/emulado) não pôde ser executada via Chrome headless dentro do sandbox local; recomenda-se revisar visualmente em `360`, `390`, `768` e `1366/1440 px` no navegador antes do commit. A seção do Grimório Marcial Sadreen permanece pendente para o próximo passo da v0.3.0.

## [0.2.0] — Em desenvolvimento

### Organização estrutural e modularização — 2026-12-16

- Branch dedicada `refactor/organizacao` criada a partir de `develop` (preservando todo o estado anterior na branch `develop`).
- Removidos diretórios e arquivos obsoletos/não utilizados em produção: `previews-lykev/` (110 capturas), `entrega/`, backups `.bak`, variantes HTML antigas (`index2.html`, `index.aetheris.html`), mídias duplicadas de `rawarch/` e `media/`, catálogos redundantes de `Assets/` e os originais não servidos de `retratos/` (preservados no histórico Git).
- Consolidada a estrutura profissional em minúsculas e `kebab-case`: `assets/fonts/` (incluindo as 3 fontes antes espalhadas em `Assets/` e suas licenças OFL em `assets/fonts/licenses/`), `assets/images/` (com `talus-hero.webp` e `capa-fallback.webp` convertidos para WebP, economizando ~3,5 MB), `assets/video/` e `docs/design-system/` (catálogo enxuto e funcional).
- Movido `AGENTS.md` de `rawarch/AGENTS.md` para a raiz do repositório e criado `.gitignore`.
- Modularizado `index.html` (de 2.175 para 282 linhas) em cinco folhas de estilo na ordem exata de cascata (`css/tokens.css`, `css/base.css`, `css/hero.css`, `css/sections.css`, `css/theme.css`) e seis scripts (`js/config.js`, `js/layout.js`, `js/book-outlines.js`, `js/particles.js`, `js/ui.js`, `js/hero-video.js`), preservando integralmente o conteúdo narrativo, a hero, o vídeo controlado por rolagem, partículas, retratos e acessibilidade.
- Validados sintaxe JS (`node --check`), integridade byte a byte dos binários restaurados contra `develop`, auditoria case-sensitive de todas as referências locais (0 ausentes, 0 obsoletas) e teste HTTP local (200 OK para todos os assets e 206 Partial Content para Range do MP4).

### Retratos e refinamento editorial — 2026-12-16

- Substituídas as iniciais de Maximus, Irgati, Aretha e Interka pelos retratos aprovados. Lykev utiliza seu retrato na seção existente, sem criar outro cartão ou seção. A paisagem local de Talus passa a compor o fundo desse bloco; a ilustração infantil anterior permanece preservada.
- Criadas dez cópias WebP locais em `media/retratos/`: 360×480 e 720×960 para cada personagem, qualidade 87. Total: 700.280 bytes; arquivos individuais entre 30.874 e 142.764 bytes. Os cinco JPEG originais de 2720×1530 em `retratos/` permanecem intactos, com SHA-256 conferido.
- Recortes individuais 3:4 de 1146×1528 px, com origem vertical em 0 e origem horizontal em: Maximus 800, Irgati 760, Aretha 660, Interka 800 e Lykev 750 px. Preservados cabelo, olhos e queixo; sem esticar, gerar ou retocar os personagens.
- Molduras finas douradas, degradê restrito à parte inferior das imagens e revelação pelo mecanismo existente. Nomes, funções e descrições permanecem em HTML abaixo dos retratos, disponíveis sem hover. Textos aprovados preservados integralmente, incluindo a biografia.
- Ajustados peso de leitura, largura de linha e entrelinha da biografia; hierarquia e espaçamentos dos cartões adaptados para quatro colunas no desktop e duas no celular de 360/390 px. Abaixo de 360 px, uma coluna.
- Imagens com dimensões explícitas, `aspect-ratio`, `srcset`, `sizes`, `loading="lazy"`, decodificação assíncrona e descrições alternativas. Movimento reduzido respeitado. Nenhuma URL privada ou dependência de Drive.
- Preservados a hero, capa, vídeo, scripts de rolagem, paleta, famílias tipográficas e partículas existentes. Corrigido o conflito entre a revelação e o alinhamento vertical do novo retrato de Lykev.
- Arquivos: `index.html`, dez WebP em `media/retratos/`, tabela de mídia do `README.md`, este changelog e capturas em `previews-lykev/retratos/`.

### Verificações desta entrega

- Chrome headless, servido por HTTP local com suporte a byte ranges: retratos em 1440, 1024, 768, 390 e 360 px. Conferidos carregamento dos cinco arquivos locais, dimensões, proporção 3:4, textos no fluxo, ausência de sobreposição entre retrato e texto de Lykev e ausência de rolagem horizontal. Revisadas capturas de desktop e celular, incluindo os dois pares de cartões.
- Executada a suíte de regressão existente em 1440, 390, 320 px com movimento reduzido e 768 px com CDN bloqueada: avanço do vídeo até aproximadamente 4,35 s, retorno ao início, quadro final acima de 14,9 s, navegação/foco, diálogos de aquisição e prévia, Escape, retorno ao topo, reflexo dos cartões e alternativa nativa sem GSAP. Todas as verificações passaram.
- Conferido o modo de movimento reduzido dos novos retratos. Nenhum erro de JavaScript ou resposta HTTP local de erro nas execuções. Comparação com a implementação inicial confirmou os scripts, HTML da hero, parágrafos aprovados e conteúdo da biografia inalterados.
- `git diff --check` sem erros de whitespace. Capturas são evidência visual, não substituem testes em aparelhos reais. Os scripts de automação utilizados são auxiliares locais em diretório temporário, sem nova dependência de execução para o site.

### Pendências da v0.2.0

- Esta entrega cobre os retratos e o refinamento editorial solicitado; **a v0.2.0 não está declarada concluída, publicada ou integrada**.
- Configurar checkout real e disponibilizar trecho de leitura aprovado; confirmar título provisório e capa final. Contatos oficiais continuam dependentes de material do autor.
- Validar Safari/Firefox e aparelhos reais, especialmente desempenho do vídeo de aproximadamente 27,3 MB e redes lentas. Não foi executada auditoria integral de acessibilidade nem medição de desempenho em dispositivos físicos.
- Revisão final e aprovação do autor antes da integração à branch principal, conforme `rawarch/AGENTS.md`. Nenhum merge, publicação ou tag foi realizado.

## [0.1.0] — 2026-12-16

### Base existente

- Site estático de apresentação de LYKEV — Crônicas de Talus, com abertura de livro em quatro etapas e seções editoriais.
- Navegação, diálogos de aquisição e prévia, tratamento de movimento reduzido e alternativas para falhas de vídeo ou CDN.
- Design System e recursos visuais, fontes locais, variantes e registros de revisões anteriores preservados.

### Documentação

- Criados README e changelog com instruções de execução, estrutura, dependências, componentes, animações, mídia e pendências.
- Registrados o estado provisório da compra e da prévia e os riscos de manutenção e desempenho para versões futuras.
