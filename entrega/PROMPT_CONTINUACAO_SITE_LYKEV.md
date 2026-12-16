# Prompt — continuação do site LYKEV

Você é um desenvolvedor front-end sênior e diretor de arte digital. Continue o site de apresentação e venda de LYKEV — Crônicas de Talus a partir do projeto existente, respeitando sua identidade visual e o universo da obra. Entregue o projeto funcionando, com as alterações em `index.html` e arquivos locais de apoio apenas quando necessário. Não substitua o trabalho existente por um template.

## Primeiro: analise o projeto real

- Leia `index.html`, `Assets/design_system.html`, os demais design systems usados pelo projeto e as regras de estilo já aplicadas. Há vários design systems na pasta: a implementação atual e sua consistência visual têm prioridade sobre misturar estilos incompatíveis.
- Examine `media/lykev-scrub-1080.mp4`, `media/lykev-scrub-720.mp4`, `media/lykev-first.jpg`, `media/lykev-last.jpg`, `rawarch/lykev-capa.jpg`, `rawarch/talus.png` e os previews em `previews-lykev/recorte/`. Preserve os arquivos, escolha os caminhos a partir do código e não assuma que outros nomes de mídia existam.
- Use como referência visual a captura fornecida `referencias/site_atual.png`, a paisagem existente `referencias/paisagem_site_atual.png` e a ficha `referencias/lykev_infancia_referencia.png` do pacote complementar. A imagem `proposta_visual/lykev_infancia_proposta.png` é uma proposta de direção de arte, sujeita à aprovação do autor antes de ser apresentada como imagem oficial. Copie somente os arquivos aprovados para `media/` e atualize os caminhos.
- Mantenha a capa e o vídeo atuais enquanto o autor não indicar qual capa atualizada deve substituí-los. O nome “O Legado de Sangue” aparece no site e no vídeo, mas seu status oficial precisa ser confirmado: preserve-o como texto provisório e não declare que está confirmado. Caso haja troca de capa, avise que vídeo, poster, primeiro e último frames devem ser substituídos de forma consistente; não tente alterar os frames via CSS.

## Identidade visual

Preserve a abertura existente: composição centralizada no livro, paisagem dramática, astrolábio dourado, ornamentos, partículas discretas, molduras e tipografia editorial de fantasia. Use os tokens já presentes, entre eles fundo `#050406`, texto `#f0e8dc`, dourados `#e8b25a` e `#eac084`, destaques claros `#f9e3b9`, com variações derivadas dos tokens do projeto. Tipos atuais incluem Cinzel para display, Cormorant Garamond para prosa e Jost para apoio; mantenha fallbacks e fontes locais disponíveis. Crie continuidade nas novas seções sem repetir a mesma composição em todas elas. Sofisticação, respiro, hierarquia clara e legibilidade são essenciais.

## Rolagem: quatro etapas iniciais com o livro

Mantenha o efeito de livro em destaque por cerca de quatro dobras de rolagem, aproximadamente 400svh de percurso total, ajustando após testes. São quatro etapas visuais dentro de uma única experiência inicial contínua, seguidas por seções normais. Não crie quatro heros que reiniciem o vídeo. Preserve a experiência atual tanto quanto possível:

1. A capa e a chamada principal, reconhecíveis como o site já existente.
2. O livro começa a abrir ou girar enquanto surge uma frase curta sobre o início da jornada.
3. O folheamento acompanha uma apresentação discreta de Lykev e dos seus primeiros vínculos.
4. O vídeo conclui no último frame disponível; uma chamada sutil convida a conhecer a história. A cena deixa de ficar fixa e a página continua naturalmente.

Não prometa um frame específico sem verificar a mídia. A rolagem para baixo avança o vídeo e para cima retorna; faça o progresso reversível, suave e proporcional, com `playsinline`, vídeo mudo, metadados carregados, poster acessível e tratamento de falhas. As setas e indicador já existentes devem refletir as mesmas etapas e alcançar posições corretas. Não crie rolagens presas ou espaços vazios ao fim da cena.

Importante: o código atual usa `--track:310svh`, `.journey` com `.hero` sticky, recorte do vídeo com canvas/silhueta e máscara, GSAP 3.13 + ScrollTrigger por CDN e fallback de rolagem nativa. Preserve ou adapte a lógica existente; não empilhe um novo `pin` sobre o sticky existente. Isole a faixa do livro das seções subsequentes: o cálculo atual usa `wrap.offsetHeight`, `window.scrollY / span()` e as setas usam `scrollTo({top:p*span()})`. Ao adicionar conteúdo, meça somente a faixa do livro e calcule o offset real do início, em vez de incluir toda a página ou assumir que a faixa começa em zero. Teste os dois sentidos, redimensionamento e inicialização no meio da página. As seções seguintes não devem alterar o mapeamento do vídeo.

Anime textos ou camadas em progressos definidos e reversíveis. No mobile, mantenha o livro visível, sem sobreposição de conteúdo, controle a altura da faixa e não prenda o usuário em uma animação longa demais. Em `prefers-reduced-motion: reduce`, ofereça imagem estática e acesso direto a todo o conteúdo. Não dependa exclusivamente da CDN; mantenha o fallback nativo.

## Conteúdo após a abertura

Crie estas seções, adaptando o espaçamento à experiência existente:

1. **A história** — sinopse curta e envolvente. Sugestão editorial para revisão: “Em Marglum, Lykev Sadreen cresce cercado pelos ensinamentos de sua família, pela disciplina de seu pai e pelo carinho de sua mãe. Sua maneira de perceber o mundo, porém, o torna diferente das outras crianças. Entre treinamentos, descobertas e amizades, ele busca seu lugar em uma terra marcada pela guerra.”
2. **Conheça Lykev** — retrato infantil em proposta visual, com texto curto sobre sensibilidade, formação familiar e busca de conexão. Não trate a ficha técnica como arte final; ela é referência. Se a imagem proposta não tiver sido aprovada, mantenha um espaço com orientação de substituição e apresente-a claramente como provisória.
3. **As pessoas ao seu redor** — cartões editoriais concisos para Maximus, pai e general; Irgati, mãe e ferreira; Aretha e Interka, amigos importantes. Não invente retratos ou características: use referências oficiais aprovadas, se entregues. Sem imagens aprovadas, desenhe cartões tipográficos elegantes, facilmente atualizáveis.
4. **Talus e a herança Sadreen** — curiosidade curta: crianças Sadreen aprendem fundamentos de proteção e controle na formação familiar. Use paisagem atual como atmosfera ilustrativa, sem identificá-la como representação canônica exata de uma localidade. Não antecipe a existência de mana ou mistérios futuros como chamadas públicas sem autorização.
5. **O começo da jornada** — cartão de prévia do livro, sem fingir que resume o capítulo 1: o conteúdo específico do capítulo ainda precisa ser conferido pelo autor. Um botão de prévia só deve abrir um conteúdo real aprovado; caso não exista, informe de forma clara que a prévia está em preparação. Não invente trechos do livro.
6. **O livro / aquisição** — capa e dados confirmados, CTA verdadeiro e estado claro caso a compra ainda não esteja disponível. A hero já possui um diálogo com a mensagem de que o link não foi publicado; preserve essa honestidade ou faça o botão conduzir à seção e ofereça o mesmo estado. Não crie preço, frete, estoque, ISBN, data, depoimentos, avaliações, números, condições ou link de pagamento fictícios.
7. **Sobre o autor e rodapé** — apresente Guilherme Machado como criador de Lykev e das Crônicas de Talus. Inclua contato e redes somente se o autor fornecer links reais.

## Coerência com o cânone

O Notion é a fonte oficial. O Volume I compreende os blocos 1, 2 e 3 e termina na cena de Lykev chorando sozinho no quarto; não inclua fatos do Bloco 4 ou posteriores nem revele mortes, batalhas ou segredos. Lykev criança tem olhos verdes, cabelo castanho muito escuro e ondulado, não usa mechas vermelhas ou barba; equipamentos de treino infantil são de madeira. O brasão escolar é um castelo dourado sobre escudo azul; a árvore representa a família Sadreen. A prancha fornecida contém detalhes ilustrativos que não devem sobrepor o Notion: não torne peso, textos ou qualquer outro detalhe gráfico automaticamente canônicos. Não invente falas oficiais, acontecimentos, símbolos ou cenas como fatos estabelecidos.

## Qualidade e entrega

- HTML semântico, navegação por teclado, foco visível, contraste, textos alternativos adequados, imagens responsivas e carregamento progressivo; não esconda informações essenciais atrás de hover.
- Otimize imagens sem danificar originais. Trate fallback de vídeo e fontes, evitando bloqueios e deslocamentos de layout. Use animações leves, suaves e discretas; evite sobrecarregar com partículas.
- Teste desktop e mobile: estado inicial, cada uma das quatro etapas, retorno pela rolagem, setas, transição para conteúdo, links, diálogo ou seção de compra, resize, movimento reduzido e ausência de CDN. Teste via servidor local; indique se algo depende de servidor ou apresenta restrições em `file://`.
- Não quebre o projeto existente nem remova arquivos. Entregue os arquivos alterados e informe claramente o que foi testado, o que requer aprovação visual, quais assets faltam e como conectar a compra depois.
