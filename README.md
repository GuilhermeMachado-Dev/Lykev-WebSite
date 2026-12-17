# LYKEV — Crônicas de Talus

Versão de referência: **0.1.0**. Vitrine editorial do Volume I, de Guilherme Machado. O ponto de entrada atual é `index.html`; a identidade visual existente é a referência para mudanças futuras.

## Executar localmente

Sirva a raiz por HTTP e abra `/index.html`. Para validação completa do vídeo, use um servidor estático que suporte requisições Range. Para uma visualização básica, com Python instalado:

```powershell
python -m http.server 8000
```

Acesse `http://localhost:8000/`. O servidor básico do Python pode não oferecer suporte a Range; use outro servidor para validar busca e desempenho do vídeo. O protocolo `file://` pode limitar vídeo e canvas. Não há build, gerenciador de pacotes ou instalação npm no projeto. Em produção, confirme o suporte a Range no servidor escolhido.

## Estrutura

| Caminho | Função |
| --- | --- |
| `index.html` | Site atual; HTML, estilos, configuração, contornos do livro e scripts no mesmo arquivo. |
| `index2.html` | Versão alternativa da experiência; usa fontes Google e recursos de `rawarch/`. |
| `index.aetheris.html`, `index.anterior.html.bak` | Variação e cópia histórica; não são a entrada principal. |
| `Assets/design_system.html` | Catálogo atual Aether, apoiado em `atelier/`, `aether-design-system/` e fontes Auralis. |
| `Assets/atelier/`, `Assets/aether-design-system/`, `Assets/auralis-design-system/`, `Assets/ix7-mission-design-system/` | Catálogos, scripts, estilos, fontes e referências visuais. Os demais `design_system*.html` são variantes. |
| `media/` | Fontes locais, imagens otimizadas e versões alternativas do vídeo e seus quadros. |
| `rawarch/` | Mídia original e arquivos usados diretamente pela abertura. |
| `entrega/` | Instruções anteriores, referências, proposta visual e cópias históricas. |
| `previews-lykev/` | Capturas e registros de revisões anteriores; não são testes automatizados. |

## Dependências e identidade

O site principal carrega GSAP e ScrollTrigger **3.13.0** via jsDelivr. Se a CDN falhar, existe controle de rolagem nativo. Fontes locais: Cormorant Garamond e Jost em `media/fonts/`, Cinzel em `Assets/atelier/`, Google Sans Flex em Auralis e IBM Plex Mono em IX7. As licenças OFL disponíveis acompanham Cormorant, Jost, Cinzel e IBM Plex Mono; verifique os termos das demais fontes antes de redistribuir.

O Design System usa fundo obsidiana, texto claro e acentos dourados, tipografia editorial, ornamentos, molduras e atmosfera de fantasia. Os tokens aplicados no site estão no `:root` de `index.html`; o catálogo em `Assets/design_system.html` é referência, não uma folha de estilos importada diretamente pelo site. Preserve ambos e valide a consistência antes de alterar qualquer um.

## Componentes e comportamento

- Abertura com livro, paisagem, título, chamada de aquisição, indicador e setas de quatro etapas.
- Navegação por capítulos e seções de história, Lykev, vínculos, Talus, prévia, livro e autor, seguidas do rodapé.
- Diálogos nativos para prévia e aquisição; links de navegação interna e acesso por teclado.
- A configuração `LYKEV`, no início de `index.html`, concentra mídia, tempos, paradas e `checkout`. A URL de compra está vazia; os botões exibem aviso. A prévia também informa que está em preparação.

## Animações e acessibilidade

A abertura mantém uma cena `sticky` enquanto a rolagem controla o quadro do vídeo, com quatro paradas reversíveis e setas. Canvas e contornos em `#book-outlines` compõem o recorte do livro. GSAP/ScrollTrigger acompanha o progresso quando disponível; há alternativa nativa. Há camadas de luz, partículas, movimento por ponteiro e revelações por `IntersectionObserver`. O projeto contempla `prefers-reduced-motion`, imagem estática e tratamento de falha do vídeo. Alterações na mídia do livro exigem conferir novamente os contornos e a sincronização.

## Mídia do site principal

| Arquivo | Uso |
| --- | --- |
| `rawarch/LivroLykev.scroll.mp4` | Vídeo da abertura, configurado a 24 fps; aproximadamente 27,3 MB. |
| `rawarch/LivroLykev.mp4` | Original configurado como alternativa. |
| `rawarch/lykev-capa.jpg`, `rawarch/inicial.png` | Capa/poster e imagem de contingência. |
| `rawarch/talus.png` | Paisagem da abertura. |
| `media/retratos/*-{360,720}.webp` | Cinco retratos aprovados, em 3:4, na seção Lykev e nos quatro cartões de vínculos; seleção responsiva por `srcset`. |
| `retratos/*.jpg` | Originais aprovados, preservados; não são carregados pelo site. |
| `media/lykev-infancia.webp` | Ilustração infantil anterior, preservada como histórico. |
| `media/talus-atmosfera.webp` | Paisagem ilustrativa na seção Talus e fundo decorativo da seção Lykev. |

`media/lykev-scrub-1080.mp4`, `media/lykev-scrub-720.mp4`, `media/lykev-first.jpg` e `media/lykev-last.jpg` são alternativas preservadas, não configuradas como mídia principal. `rawarch/` também guarda outras versões e referências; `entrega/` guarda originais e proposta da ilustração. A troca de capa deve considerar vídeo, poster, quadros e contornos em conjunto.

## Pendências e riscos para próximas versões

- Definir a URL real de compra, um trecho de leitura aprovado e, se desejado, contatos oficiais. Confirmar o título provisório “O Legado de Sangue” e a capa final.
- O vídeo de abertura é grande e usa `preload="auto"`; avaliar custo de transferência e desempenho em redes lentas antes de otimizar, preservando o alinhamento do recorte.
- O arquivo principal concentra conteúdo, CSS, JavaScript e dados de contorno, o que dificulta manutenção e revisão. Uma eventual modularização exige testes de regressão visual e funcional.
- A CDN é uma dependência externa para a animação aprimorada; verificar periodicamente tanto o caminho com CDN quanto o fallback. `index2.html` também depende de Google Fonts.
- Existem várias versões, backups e catálogos: confirmar qual arquivo está sendo publicado e evitar misturar variantes. Não excluir arquivos históricos sem revisão.
- Revalidar compatibilidade, teclado, diálogos, contraste, movimento reduzido, vídeo, redimensionamento e desempenho em navegadores e dispositivos reais. As capturas e o relato em `entrega/LEIA-ME.md` documentam validações anteriores, não uma execução atual de testes.

O Notion é a fonte editorial indicada pelo material de entrega; confira informações narrativas e aprovações antes de publicar alterações de conteúdo.
