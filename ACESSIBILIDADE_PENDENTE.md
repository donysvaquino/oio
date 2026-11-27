# Acessibilidade do OIO — acompanhamento

Este arquivo registra as melhorias identificadas na revisão de outubro de 2026. O VLibras e o SeeB já foram integrados. O conteúdo provisório foi substituído por textos concretos e alternativas para imagens informativas, para permitir uma primeira avaliação com leitor de tela. Os widgets oferecem recursos opcionais ao visitante, mas não substituem a acessibilidade do próprio site.

## Integrado nesta etapa

- [x] Carregar o [VLibras Widget](https://www.vlibras.gov.br/doc/widget/installation/webpageintegration.html) uma vez em `index.html`, para aparecer nas três rotas, com o botão inicialmente à esquerda para não sobrepor o SeeB.
- [x] Carregar o [SeeB Widget](https://seeb-page.vercel.app/docs.html) uma vez em `index.html`. O `#seeb-content-wrapper` envolve apenas a aplicação React, para que o widget não mova o nó do VLibras nem os scripts.
- [x] Adaptar a interação do SeeB com teclado: tornar o ícone acionável com Enter/Espaço, retirar os controles do painel fechado da ordem de foco e devolver o foco ao ícone ao fechar. Esta adaptação depende dos seletores atuais do widget externo e deve ser reavaliada se ele for atualizado.
- [x] Usar `lang="pt-BR"`, descrever as imagens informativas e retirar o texto de preenchimento das páginas ativas. As descrições e o conteúdo do produto ainda podem ser refinados pela equipe.
- [x] Exibir dados do Censo 2022 com rótulos, valores e fonte do IBGE na página Dados.
- [x] Substituir os valores repetidos de bateria por recursos descritos para o protótipo e usar uma tabela semântica nas especificações.

## Prioridade alta — estrutura, teclado e conteúdo

- [x] Definir um título de página próprio para Início, Funcionalidades e Dados.
- [x] Criar um link “Pular para o conteúdo” antes da navegação, com foco visível e deslocamento para cabeçalho fixo.
- [x] Corrigir a ordem de foco do menu móvel. Fechar com Esc e devolver o foco ao botão.
- [x] Gerenciar o foco quando o React Router troca de rota, com título e foco no conteúdo principal.
- [x] Revisar a hierarquia de títulos, inclusive os títulos do rodapé.
- [x] Confirmar com a equipe a lista de peças, a estimativa de R$ 300 para materiais e que o protótipo está finalizado. Remover personagens fictícios da seção de pessoas.
- [ ] Confirmar afirmações sobre alcance e desempenho por meio de testes documentados do protótipo antes de publicá-las.
- [ ] Revisar as alternativas das imagens com pessoas cegas; manter `alt=""` apenas nas decorativas e detalhar diagramas complexos conforme a necessidade do teste.

## Prioridade alta — mídia e dados

- [x] Adicionar botão para pausar os vídeos automáticos das páginas Início e Funcionalidades. Por decisão do projeto, essas duas heroes iniciam automaticamente mesmo com a preferência por movimento reduzido; o botão de pausa permanece acessível por teclado e leitor de tela. Reavaliar essa escolha nos testes com usuários.
- [ ] Providenciar legendas sincronizadas, transcrição e, onde a informação visual exigir, audiodescrição para os vídeos “Como o OIO enxerga o mundo” e “Segurança e confiança”.
- [x] Simplificar os botões de reprodução duplicados do player em pausa. Dar ao controle de progresso um nome e valor compreensíveis em minutos e segundos.
- [x] Anunciar a posição do carrossel, por exemplo “Imagem 2 de 5”. As imagens já têm alternativas iniciais.

## Prioridade média — formulário e apresentação

- [x] Mostrar os rótulos do formulário de contato permanentemente e indicar os campos obrigatórios.
- [x] Informar que os dados enviados pelo formulário são processados por um serviço externo.
- [x] Conectar o formulário ao FormSubmit, com estado de envio, confirmação e erro acessíveis.
- [ ] Confirmar o link de ativação recebido em `oiosensorial@gmail.com` e testar uma mensagem entregue na caixa de entrada. Revisar erros por campo e foco após o envio.
- [ ] Testar zoom de texto a 200%, zoom de página a 400%, largura equivalente a 320 px e espaçamento de texto aumentado. Corrigir tamanhos fixos, cortes por `overflow` e sobreposição.
- [ ] Medir contraste de texto e controles, sobretudo texto branco sobre imagens e vídeos. Testar foco visível e modos de alto contraste do sistema.
- [ ] Rever textos pequenos (12–13 px) e aumentar quando prejudicarem a leitura.
- [x] Fazer o `scroll-behavior: smooth` global respeitar `prefers-reduced-motion`; rever animações e transições além do Slider.

## Validação antes da publicação

- [ ] Testar as três rotas somente com teclado e com leitor de tela (NVDA no Windows; VoiceOver se houver Mac). Incluir menu, carrossel, vídeos, formulário e os dois widgets.
- [ ] Testar VLibras e SeeB juntos em desktop, celular e com zoom. Conferir posição dos botões/painéis, ordem de foco, camadas, conflitos dos atalhos e efeitos dos filtros no cabeçalho e na mídia.
- [ ] Verificar carregamento dos scripts externos, desempenho e comportamento quando um serviço estiver indisponível. Conferir as alegações de privacidade diretamente com as versões utilizadas antes de publicar.
- [ ] Usar auditoria automática como apoio, sem substituir teste humano: [W3C Evaluation](https://www.w3.org/WAI/test-evaluate/), [ASES/eMAG](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/modelo-de-acessibilidade), `eslint-plugin-jsx-a11y-x` e `@axe-core/playwright` (confirmar compatibilidade com as versões do projeto).
- [ ] Conferir o site com [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) e os guias brasileiros de acessibilidade digital; registrar problemas e resultados dos testes.
