# Minha Lista de Compras — histórico de versões

## V27 — 20/12/2026
- Importação de nota: o ⚠ some assim que você escolhe o item (ou desmarca a linha). Antes ele continuava aparecendo e não dava para saber qual linha ainda faltava.
- Acima do botão Salvar aparece "Falta confirmar N itens" com os nomes. Ao tentar salvar com pendências, o app leva até a primeira linha, destaca as pendentes em vermelho e diz o nome do item.

## V26 — 20/12/2026
- Senha nova com no mínimo 8 caracteres (cadastro e troca de senha). Quem já tem senha de 6 continua entrando normalmente.
- "Esqueci a senha": ao abrir o link do e-mail, o app agora pede a senha nova (antes entrava sem trocar a senha).

## V25 — 20/12/2026
- Importação de nota, "Outro item (digitar)": corrige o bloqueio quando o nome digitado não existia (agora cria o item).
- Ao digitar, mostra os itens que já existem e parecidos (toque para usar), para evitar duplicidade.
- Permite escolher a categoria do item novo (também em "➕ Novo").
- Ao salvar, se o nome novo for parecido com um item existente, pergunta se é o mesmo item.

## V24 — 19/12/2026
- As 9 confirmações do navegador viraram janelas do design comum (core/js/dialogs.js), com botões que dizem o que fazem, como "Juntar em uma nota" ou "São notas diferentes", no lugar de OK e Cancelar.

## V23 — 17/12/2026
- "Sair" desconecta só este navegador (scope local). Antes, sair derrubava a sessão em todos os aparelhos.
- Trocar a senha continua desconectando todos os aparelhos, por segurança.
- O uso da IA passa a ser registrado pela função no servidor (tabela ai_eventos).

Reúne os antigos arquivos LEIA-ME (mais recente primeiro). Novas versões: acrescentar no topo.

## V22 — base comum (15/12/2026)
- Visual novo da família de apps: base comum em westterj.github.io/core (cores, fonte Inter, ícones desenhados, tema claro/escuro automático), destaque laranja do Compras.
- Login no mesmo modelo dos outros apps, com "Esqueci a senha" e mensagens de erro em português.
- Menu lateral marinho no computador; no celular, barra inferior com botão + e menu ☰ para as outras telas.
- Agora é instalável no celular (manifest, ícones e service worker que limpa só o próprio cache).
- CSS antigo (camadas V1 a V21) trocado por css/app.css; nenhuma regra de dados mudou.

## Resumo
- V11: lista nativa (categorias recolhíveis, marcar todos, edição, mercado atual/sigla, filtro), associação de itens da nota com confirmação, revisão no histórico, JSON tolerante, prazo 130 s. Remove complementos V9/V10 e o carregador.
- V10/V9 (Copilot): complemento da lista por script externo; não carregava (removido).
- V7: login, sincronização com shopping_*, família, IA de notas.
- V6 e anteriores: app local.
- V12: tabela de conversão (shopping_product_aliases) usada na associação das notas; renomear item preserva histórico; notas de 30/10 e 06/11 carregadas no banco.
- V13: edição por toque, ocultar marcados, menu Cadastros (mercados, categorias, itens, conversões), últimas compras editáveis, ciclo de reposição editável + adicionar todas as sugestões, nome da identificação salvo.
- V14: sigla própria por mercado; conversões de descrição da nota por mercado.
- V15: login obrigatório (tela de entrada antes de qualquer dado); removidos os dados embutidos no código e o armazenamento local da lista; app abre vazio e carrega da nuvem.
- V16: corrige categoria perdida ao incluir produto (id duplicado), botão ＋ de preço abre janela própria, ícone do carrinho na aba.
- V17: botão para tirar foto da nota pela câmera dentro do app; mensagem em português para alta demanda da IA. Nota de 13/11/2026 (23 itens, R$ 284,18) carregada no banco.
- V18: removido Marcar todos; resumo persistente e orientações nos erros da análise de notas; aviso fixo com "Tentar de novo" quando o salvamento na nuvem falha.
- V19: ordem alfabética, aviso de itens repetidos/parecidos e união de itens, histórico de atividades por data, importação com várias fotos (mesma nota / mesmo mercado), linhas repetidas somadas, associação a outro item digitando.
- V20: corrige erro ao salvar nota com itens repetidos; total da última compra por compra e com totais impressos.
- V21: histórico de notas movido para o topo de Notas fiscais e dados.

## LEIA-ME_V21

```text
V21: o histórico das notas lançadas agora aparece no TOPO da tela "Notas fiscais e dados" (antes ficava abaixo do bloco de importação, fora da vista).
Toque em uma compra para editar mercado, data, itens, quantidades, preços e associações.
Suba index.html e compras-supabase.js no GitHub.
```

## LEIA-ME_V20

```text
MINHA LISTA DE COMPRAS V20  (index.html + compras-supabase.js)
- Corrige o erro "ON CONFLICT DO UPDATE command cannot affect row a second time": linhas repetidas da nota (ex.: Pudim x3) criavam itens novos com o mesmo nome e o envio tentava gravar o mesmo produto duas vezes. Agora itens com o mesmo nome são reaproveitados e o envio remove duplicados.
- Total da última compra: passa a ser o total da ÚLTIMA COMPRA (não de tudo o que tem a mesma data), usando o total impresso na nota por linha quando disponível. Rótulo mostra data e mercado.
- Itens repetidos na nota viram uma linha só com a quantidade somada e o total impresso somado.
```

## LEIA-ME_V19

```text
MINHA LISTA DE COMPRAS V19  (index.html + compras-supabase.js)

LISTA
- Itens em ordem alfabética dentro de cada categoria (também em Cadastros).
- Itens com o mesmo nome: aparece um aviso "São o mesmo item?" com Sim, unir / Não, manter separados (a escolha é lembrada).
- Ao cadastrar um item parecido com um existente, o app pergunta se é o mesmo item antes de criar (OK = usa o existente e volta para a lista).
CADASTROS
- Botão 🔀 em cada item: unir com outro item existente, digitando para filtrar. Preços e conversões das notas passam para o item mantido.
NOTAS FISCAIS
- Últimas compras: lista com "Ver mais compras"; em cada linha dá para trocar a associação digitando o nome de um item existente.
- Importação com várias fotos: pergunta se são partes da MESMA nota (junta e ignora linhas repetidas pelo número sequencial da nota) ou, se forem notas diferentes, se são do MESMO supermercado.
- Linhas repetidas com o mesmo item e o mesmo valor viram um único registro com a quantidade somada (total da compra preservado).
- Na revisão, além de "Novo" e das sugestões, há "Outro item (digitar)…" para associar a qualquer item existente filtrando pela digitação.
ATIVIDADE
- Histórico completo agrupado por dia (Hoje, Ontem, datas), com filtro por data, busca e "Ver mais". O app carrega as últimas 1000 alterações da nuvem.
```

## LEIA-ME_V18

```text
MINHA LISTA DE COMPRAS V18  (index.html + compras-supabase.js)
- Removido o botão "Marcar todos" da tela inicial.
- Análise de notas: o resultado de cada foto fica num resumo que NÃO some ("2 de 3 fotos lidas"), com o que houve, como resolver e o detalhe técnico.
  Botão "Tentar de novo as fotos com erro" repete só as que falharam, sem perder as já lidas.
  Antes, o aviso de erro era sobrescrito pelo texto de progresso/sucesso e desaparecia em segundos.
- Erros ao salvar na nuvem: aviso fixo na tela (não some sozinho) com explicação, orientação, detalhe técnico e botão "Tentar de novo".
  Enquanto houver erro, as alterações continuam na tela e o navegador avisa antes de fechar a página.
```

## LEIA-ME_V17

```text
MINHA LISTA DE COMPRAS V17  (index.html + compras-supabase.js)
- Notas fiscais: botão "📷 Tirar foto" abre a câmera do celular direto no app (várias fotos podem ser somadas); "Escolher arquivos" continua para fotos já tiradas.
- Erro "This model is currently experiencing high demand" (alta demanda do Gemini, HTTP 503) agora aparece em português e com orientação de tentar de novo.
```

## LEIA-ME_V16

```text
MINHA LISTA DE COMPRAS V16  (index.html + compras-supabase.js; só o index.html mudou em relação à V15)

CORREÇÕES
- "＋ Produto": a categoria escolhida era ignorada porque o campo "Nova categoria" do menu Cadastros usava o mesmo id (newCat) do seletor da janela e o código lia o campo errado. Id renomeado; o seletor agora é atualizado a cada mudança de categorias e nunca fica vazio.
- Botão ＋ (registrar preço) na lista: preenchia o formulário da página Preços, que fica escondida; por isso parecia não fazer nada. Agora abre uma janela própria (produto, preço, data, supermercado já preenchido com "Estou em").
- Ícone do carrinho na aba do navegador (favicon) e no ícone de atalho do celular, embutido no próprio index.html.
```

## LEIA-ME_V15

```text
MINHA LISTA DE COMPRAS V15  (index.html + compras-supabase.js; substitui a V14)

SEGURANÇA / ACESSO
- O app agora EXIGE login: ao abrir, aparece só a tela de entrada ("Verificando acesso…"); nada da lista é exibido antes.
- Removidos os dados embutidos no código (lista inicial de 79 itens e 8 preços de exemplo). O app abre vazio e baixa tudo da nuvem depois do login.
- O app não guarda mais a lista no aparelho: os dados antigos em cache (compras_v1/compras_v2/backup) são apagados ao abrir; ao sair, a tela é limpa.
- Se houver alteração ainda não enviada, o navegador avisa antes de fechar a página.
- Os dados continuam protegidos no Supabase por RLS (só participantes da lista leem/escrevem).

OBSERVAÇÕES
- O nome de quem usa (Família) agora vem da conta e é salvo nela.
- "Criar conta" continua aberto; quem criar conta vê apenas uma lista própria e vazia, nunca a da família.
```

## LEIA-ME_V14

```text
MINHA LISTA DE COMPRAS V14  (index.html + compras-supabase.js; substitui a V13)

NOVO
- Cadastros > Mercados: campo SIGLA (até 5 letras) ao lado do nome amigável. Vazio = sigla automática.
- Conversões por mercado: a descrição da nota passa a valer para o mercado em que foi confirmada.
  No mesmo mercado associa sozinho (✓). Vista só em outro mercado, aparece como sugestão para confirmar ("outro mercado").
  Assim o mesmo item pode ter descrições diferentes em cada mercado, e a mesma descrição pode apontar para itens diferentes.
- Renomear o nome amigável de um mercado leva junto as conversões dele. Em Cadastros > Itens cada conversão mostra o mercado.

BANCO (já aplicado): shopping_stores.sigla; shopping_product_aliases.store_norm (as 68 conversões atuais foram atribuídas a "Padovani e Pedroso").
```

## LEIA-ME_V13

```text
MINHA LISTA DE COMPRAS V13  (index.html + compras-supabase.js; substitui a V12)

NOVO
- Lista: toque no nome do item para editar (nome, categoria e "repor a cada N dias"). Botão "Ocultar marcados" (lembra a escolha).
- Menu Cadastros: Mercados (nome amigável x nome da nota, aplicado automaticamente nas próximas notas), Categorias (renomear/criar),
  Itens com busca, edição, exclusão e as conversões da nota de cada item (✕ remove a conversão).
- Notas fiscais e dados > Últimas compras: abrir uma compra, editar mercado/data, associação, quantidade e preço de cada linha, excluir linha ou compra.
- Previsão: ciclo definido por você (por item) sobrepõe o cálculo automático; botão "Adicionar todas as sugestões à lista".
  Corrigido: o botão de adicionar aparecia no item errado (marcado = comprado, então só itens marcados voltam à lista).
- Família: o botão "Salvar identificação" não tinha ação. Agora salva o nome (e o segue na sua conta ao entrar em outro aparelho).

BANCO (já aplicado): shopping_stores (nome amigável do mercado) e coluna shopping_products.cycle_days.
```

## LEIA-ME_V12

```text
MINHA LISTA DE COMPRAS V12  (substitui a V11; arquivos: index.html + compras-supabase.js)

NOVO NA V12
- Tabela de conversão no Supabase: shopping_product_aliases (descrição impressa na nota -> produto da lista).
- Ao analisar uma nota com IA, o app consulta primeiro a conversão: o que já foi aprendido associa sozinho (✓).
- Ao salvar uma nota, cada associação confirmada vira conversão; corrigir no histórico (✎) atualiza a conversão.
- Renomear um item passa a renomear o produto no banco, preservando histórico de preços e conversões.

DADOS JÁ INCLUÍDOS NO BANCO (pelo Claude, a partir das fotos)
- NFC-e 30/10/2026 19:26, Padovani e Pedroso: 57 itens, R$ 769,17 (substituiu a compra parcial "Nota enviada" de R$ 106,72, que era um subconjunto desta nota).
- NFC-e 06/11/2026 18:09, Padovani e Pedroso: 56 itens, R$ 711,67.
- 68 conversões cadastradas e 19 itens novos criados na lista.

PARA REVISAR NO HISTÓRICO (associação por aproximação)
- "PAO WICKBOLD DO FORNO 100%" -> Pão integral 100% nutrição Do Forno (também existe "Pão Wickbold do Forno").
- "PAO PULMAN FORMA 480G" -> Pão de forma Amanda (marca diferente).
- "CREME BOZZANO REFRESCANT" -> criado como Creme de barbear Bozzano; "FILTRO MOINHO FINO" e "VERDE CAMPO LACFREE ZIGRED" têm texto parcialmente ilegível na foto.

EDGE FUNCTION (ainda pendente): ver LEIA-ME_V11.txt (modo "nota" em dynamic-service).
```

## LEIA-ME_V11

```text
MINHA LISTA DE COMPRAS V11
Arquivos: index.html + compras-supabase.js (juntos, na raiz). APAGUE do repositório: compras-lista-v9.js e o compras-supabase.js antigo
(era um carregador que buscava o código em raw.githubusercontent.com; o navegador bloqueia script servido como texto puro).

LISTA (agora dentro do index.html, sem script externo)
- Categorias abrem/fecham; abertas só as com itens pendentes (sua escolha fica salva). Expandir/Recolher tudo. Marcar todos (com confirmação).
- Editar item na própria linha (nome e categoria), sincronizado com o Supabase.
- "Estou em": mostra o menor preço e o último com sigla do mercado (✓ Melhor aqui / diferença). Filtro por supermercado.
NOTAS COM IA
- Cada item da nota é associado ao item mais parecido da lista. Dúvida (⚠): você escolhe o item ou cria novo; só salva após confirmar.
- Histórico mostra a loja (sigla) e o nome original da nota; o ✎ permite corrigir a associação depois (sincroniza).
- JSON da IA cortado/inválido é reparado; prazo de 130 s; mensagem clara de cota esgotada.
SUPABASE
- Associação salva em shopping_purchase_items.product_id; texto original da nota em product_name.

EDGE FUNCTION dynamic-service (necessário para a IA de notas funcionar bem)
1) No tipo de MODOS acrescentar: semRaciocinio?: boolean
2) Em MODOS acrescentar: nota: { texto: 4000, tokens: 8000, temp: 0.1, imagem: true, semRaciocinio: true },
3) Trocar a linha do thinkingConfig por:
   const thinkingConfig = (rapido || modo?.semRaciocinio) ? { thinkingBudget: 0 } : (thinkingEnv ? { thinkingBudget: Number(thinkingEnv) } : null);
Motivo: sem o modo "nota" a função limita a saída a 1800 tokens e o raciocínio interno consome quase tudo (log: 58 tokens de saída, JSON cortado).
```

## LEIA-ME_V10

```text
MINHA LISTA DE COMPRAS — V10

Corrigido o carregamento das evoluções: o index.html já inclui compras-supabase.js; esse arquivo agora inicializa, em sequência, o sincronizador do app e compras-lista-v9.js. Assim, os recursos da lista não ficam desconectados do HTML.

Na tela Lista de compras:
- Categorias recolhíveis; na primeira visualização ficam abertas as que têm itens pendentes. Há botões Expandir tudo e Recolher tudo; a preferência é salva neste navegador.
- Marcar todos os itens pendentes.
- Editar o nome do item diretamente na lista.
- Informar o supermercado atual.
- Ver, por item, o último preço, loja e data, o menor preço já registrado e a comparação com a loja selecionada.
- Filtrar a lista por supermercado com base nos preços do histórico.

A comparação usa somente preços registrados no app e não consulta preços atuais de lojas. O campo de supermercado, o filtro e o estado das categorias ficam neste navegador.

Se a tela ainda servir uma versão em cache, faça uma recarga forçada (Ctrl+F5 ou equivalente). O recurso precisa que compras-supabase.js, compras-lista-v9.js e index.html estejam publicados juntos na pasta raiz do site. O sincronizador original é carregado a partir do commit estável cda3a65a73ae487a7690aeb6a050c1c970152031 do repositório, para preservar login e sincronização existentes.
```

## LEIA-ME_V9

```text
MINHA LISTA DE COMPRAS — V9

Este complemento adiciona melhorias à tela Lista de compras:
- Categorias recolhíveis. Na primeira exibição, categorias com itens pendentes ficam abertas e as demais fechadas. A escolha manual é guardada neste navegador.
- Botão para marcar todos os itens desmarcados como comprados.
- Edição do nome do item diretamente na lista.
- Campo para informar o supermercado atual e comparar os preços registrados do item: última compra, menor preço histórico e último/menor preço no supermercado selecionado.

INSTALAÇÃO
1. Mantenha compras-lista-v9.js na mesma pasta que index.html e compras-supabase.js.
2. No index.html, imediatamente depois de <script src="compras-supabase.js"></script>, adicione:
   <script src="compras-lista-v9.js"></script>
3. Publique os arquivos e recarregue a página. O complemento funciona sem alteração no banco.

A comparação usa somente os preços registrados no próprio app; não consulta preços atuais dos supermercados. O campo de supermercado atual fica salvo localmente neste navegador. O código de edição atualiza o nome em shopping_items se houver sessão/permissão para a alteração.
```

## LEIA-ME_V7

```text
MINHA LISTA DE COMPRAS V7
- Novo arquivo compras-supabase.js (subir junto com o index.html, na mesma pasta).
- Login por e-mail/senha e Google, com URL e chave pública do projeto "Bases" já no código (nada digitado na tela).
- Sincronização com shopping_lists/categories/products/items/purchases/purchase_items/activity; convites por e-mail (shopping_members) com aceite automático no login.
- IA de notas fiscais: edge function dynamic-service, modo "nota"; só aparece para quem tem permissão (mesma regra do app de estudos: study_my_access) e registra o uso em study_ai_usage (modo compras_nota).
- Sem login o app continua local. Primeiro login sem lista: cria a lista e envia os dados locais; a cópia local fica em compras_backup_pre_cloud.
- Correções: CSS/HTML com "\n" solto que anulava o tema V4; data "hoje" em UTC (virava amanhã após 21h); botão de CSV sem função (removido); código morto da previsão; painel de IA ilegível no modo escuro; "Última compra" mostrava um preço, agora soma a data.
- Edge function (recomendado): na constante MODOS adicionar
  nota: { texto: 4000, tokens: 6000, temp: 0.1, imagem: true },
```

## LEIA-ME_V6

```text
MINHA LISTA DE COMPRAS V6
- Corrigido o mapeamento dos painéis: cada módulo agora recebe seu elemento correto.
- A tela Lista recebe a lista de produtos e o resumo de quatro indicadores, sem substituir um pelo outro.
- Preços contém formulário, análise e histórico em painéis separados.
- Previsão, Família, Atividade e Notas fiscais recebem seus próprios conteúdos.
- Os dados exibidos dependem do conteúdo salvo no navegador. Histórico e previsão permanecem vazios até existirem compras/preços registrados.
- A sincronização Supabase e a análise OCR/IA continuam pendentes de integração de backend.
Para GitHub Pages: substituir o index.html pela versão deste pacote.
```

## LEIA-ME_V4

```text
# Minha Lista de Compras — V4

## O que mudou
- Identidade visual alinhada ao Diário Nutricional V47.2 e ao Planejador de Estudos V10.37.
- Cabeçalho azul institucional (#003a70) com detalhe amarelo (#ffc20e).
- Menu lateral recolhível no computador.
- Menu lateral deslizante em telas menores e barra inferior para navegação rápida no celular.
- Tema claro/escuro com preferência salva no dispositivo.
- Cartões, indicadores, campos e botões padronizados; melhor adaptação a telas pequenas.
- Mantidas as funcionalidades da V3: lista por categorias, marcação de itens, registro e análise do histórico de preços, importação/exportação, atividade local e previsão inteligente por mediana.

## Situação da integração
Esta entrega é uma atualização visual/estrutural da V3. O aplicativo permanece em modo local neste arquivo. O login Google, sincronização familiar em tempo real e acesso às tabelas `shopping_*` do Supabase ainda não estão conectados. Não insira chaves privadas no HTML.

## Como testar
1. Extraia o ZIP.
2. Abra `minha_lista_compras_v4.html` no navegador.
3. Teste a lista, registro de preços e previsão.
4. Reduza a largura do navegador para testar o menu móvel e a barra inferior.
5. Use o botão ◐ para alternar o tema.

Os dados locais da V3 usam a chave `compras_v2` no armazenamento do navegador. Para preservar dados existentes, teste no mesmo navegador/perfil onde a V3 foi utilizada.
```

