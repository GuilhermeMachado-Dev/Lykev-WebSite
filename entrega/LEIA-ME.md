# Entrega do site LYKEV

A continuação está em `index.html`. A abertura existente foi preservada e seguida pelas sete seções pedidas no pacote.

## Conteúdo entregue

- Abertura única com quatro etapas reversíveis, seguida por conteúdo normal.
- História, Lykev criança, vínculos, Talus e formação Sadreen, estado da prévia, aquisição, autor e rodapé.
- Navegação interna, dois diálogos acessíveis e tratamento de movimento reduzido.
- Fontes locais e imagens WebP, com originais preservados.

A faixa inicial mede aproximadamente 400svh no desktop e 320svh no mobile. O primeiro valor inclui a tela visível e 300svh de percurso. O mobile usa 220svh de percurso. Os valores ficam em `LYKEV.scroll`.

O mapeamento do vídeo usa somente a altura e o início real de `.journey`. As seções subsequentes não afetam o tempo do vídeo. A fixação continua sendo feita por `position:sticky`. O ScrollTrigger controla o progresso e a alternativa nativa assume o controle quando a CDN está indisponível.

## Arte e conteúdo

A imagem `entrega/proposta_visual/lykev_infancia_proposta.png` foi aprovada pelo autor nesta conversa para uso no site. Sua cópia otimizada é `media/lykev-infancia.webp`. A ficha técnica permanece apenas como referência.

Os nomes, vínculos e a formação foram conferidos nas páginas oficiais do Notion.

- [Bloco 1 — Infância](https://app.notion.com/p/409e1096bf9d81029729cf765a90f06e)
- [Lykev Sadreen — Ficha narrativa e visual](https://app.notion.com/p/409e1096bf9d8104a7dfd26ba2ffd460)

A página pública apresenta somente a infância e os vínculos necessários para divulgar o livro. A paisagem é identificada como composição ilustrativa. Os cartões dos outros personagens usam iniciais tipográficas, sem retratos inventados.

“O Legado de Sangue” permanece como título provisório, identificado na seção de aquisição. O vídeo e a capa atuais foram preservados. A confirmação do título e uma eventual nova capa continuam pendentes. Quando houver substituição de capa, atualize de forma consistente o vídeo, o poster e o primeiro e último frames. Os contornos do recorte também precisam acompanhar uma nova mídia.

## Configurações futuras

### Compra

Preencha `LYKEV.checkout` no início de `index.html` com a URL real. Os dois botões de aquisição passam a direcionar para esse endereço e o texto de estado é atualizado automaticamente.

Enquanto a configuração estiver vazia, os botões abrem o aviso de que o link ainda não foi publicado. Não há preço, disponibilidade ou condições inventadas.

### Prévia

O pacote não fornece um trecho de leitura aprovado. O botão “Sobre a prévia” abre o estado “Em preparação”. Quando o autor entregar o arquivo aprovado, substitua essa ação por um link para o arquivo real e atualize os textos da seção.

### Contato e imagens

Links de contato e redes não foram fornecidos e, por isso, não foram incluídos. Retratos oficiais de Maximus, Irgati, Aretha e Interka podem substituir as iniciais nos cartões futuramente.

## Arquivos

- `index.html` recebe a implementação.
- `media/lykev-infancia.webp` contém a arte infantil aprovada e otimizada.
- `media/talus-atmosfera.webp` contém a paisagem otimizada para a seção de Talus.
- `media/fonts/` contém Cormorant Garamond e Jost, com licenças OFL.
- `entrega/index-antes-continuacao.html.bak` preserva a página anterior.
- `previews-lykev/final/` contém as capturas de validação.
- `index2.html`, as outras versões e as mídias originais permanecem preservados.

O vídeo usado continua sendo `rawarch/LivroLykev.scroll.mp4`, medido em 360 quadros, 24 fps e 15 segundos. Foram examinadas também as versões de 1080p e 720p de `media/`. O arquivo atual foi mantido para preservar o alinhamento com os contornos de recorte já medidos.

## Execução

Sirva a raiz do projeto por HTTP estático e abra `index.html`. Não há compilação nem dependências de npm.

O protocolo `file://` pode restringir a leitura de quadros do vídeo pelo canvas ou exigir comportamento diferente de carregamento, conforme o navegador. A validação usa servidor HTTP local com suporte a Range para o MP4. Fontes e imagens são locais. GSAP e ScrollTrigger 3.13.0 usam CDN, com rolagem nativa de alternativa.

## Validação realizada

Testado no Chrome por servidor HTTP local.

- Desktop de 1440 × 900 e celular de 390 × 844.
- Quatro etapas com vídeo pausado nos tempos aproximados de 0 s, 4,35 s, 9,6 s e 14,98 s.
- Avanço e retorno por scroll e pelas setas, incluindo estabilização do quadro.
- Passagem da cena fixa para a história sem reiniciar o vídeo.
- Continuação do conteúdo sem alterar o mapeamento do vídeo.
- Redimensionamento para 1024 × 768 e recarregamento no meio da experiência.
- Botões de aquisição e prévia, Escape e permanência do foco nos diálogos.
- Movimento reduzido, falha de vídeo e GSAP bloqueado.
- Ausência de overflow horizontal, IDs duplicados e erros JavaScript nos testes.

As capturas originais das quatro etapas e das seções estão em `previews-lykev/final/`. As prévias atualizadas das seções, após o refinamento de espaçamento, estão em `previews-lykev/espacamento/`.

A arte infantil está aprovada. A confirmação do título e a seleção do trecho de leitura permanecem com o autor. O site está implementado e pronto para receber o endereço de compra real.

## Refinamento de espaçamento

As margens das seções foram padronizadas e reduzidas. Títulos, parágrafos e cartões receberam distâncias menores. A prévia e a apresentação do autor foram reorganizadas para ocupar menos espaço, com adaptação específica no celular.

Na tela de 1440 × 900, o conteúdo após a abertura passou de aproximadamente 6095 px para 4322 px, redução de 29%. No celular de 390 × 844, passou de 6455 px para 5068 px, redução de 21%. A medição considera as sete seções e a navegação de capítulos.

A revisão visual também cobriu tablet de 768 × 1024 e celular de 320 × 568. Os testes não identificaram overflow horizontal ou erros JavaScript. Foram alterados somente os estilos da continuação editorial.

A versão anterior a esse ajuste foi preservada em `entrega/index-antes-espacamento.html.bak`.
## Identificações e rodapé

As funções dos personagens usam dourado do projeto, peso 500 e tamanhos entre 11 e 13 px. A fonte e a cor são definidas no próprio papel de texto para impedir a herança dos estilos leves dos parágrafos.

A marca-d'água LYKEV foi integrada ao fundo da apresentação do autor. O rodapé contém apenas a linha final de informações e a navegação para o início. As prévias atualizadas estão em `previews-lykev/rodape/`.

A versão anterior foi preservada em `entrega/index-antes-rodape.html.bak`.