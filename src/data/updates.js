export const updates = [
  {
    version: 'v1.6.34',
    date: '2026-12-30',
    title: 'Lembretes automáticos mais estáveis',
    summary: 'A verificação de prazos e da fila passou a ser agendada no próprio banco de dados.',
    items: [
      'A verificação roda a cada 30 minutos e não é mais desligada por falta de atividade no repositório.'
    ]
  },
  {
    version: 'v1.6.33',
    date: '2026-12-30',
    title: 'Fila de espera corrigida e fim do Bitrix24',
    summary: 'A fila agora só avança quando o livro é devolvido, e os avisos passam a ficar somente no Biblio.',
    items: [
      'Quem está na fila não recebe mais aviso de livro disponível enquanto ele ainda está emprestado.',
      'Um empréstimo atrasado não faz mais ninguém perder o lugar na fila.',
      'O envio de avisos e automações para o Bitrix24 foi removido.'
    ]
  },
  {
    version: 'v1.6.32',
    date: '2026-11-09',
    title: 'Log focado em ações relevantes',
    summary: 'O histórico administrativo agora prioriza movimentações e alterações que afetam o sistema e outros usuários.',
    items: [
      'Ações de marcar notificações como lidas deixaram de ser registradas.',
      'Alterações do próprio perfil e envios auxiliares de imagem também não ocupam mais o Log.',
      'Registros antigos dessas ações de baixa relevância deixaram de aparecer na visualização do histórico.'
    ]
  },
  {
    version: 'v1.6.31',
    date: '2026-10-28',
    title: 'Navegação e Log mais claros',
    summary: 'O acesso ao perfil e o histórico administrativo ficaram mais fáceis de identificar.',
    items: [
      'O nome do usuário agora possui ícone e destaque visual para indicar que abre o perfil.',
      'O Log passou a exibir descrições em linguagem simples, sem campos técnicos ou siglas de requisição.',
      'Detalhes repetidos ou internos foram removidos da visualização do histórico.'
    ]
  },
  {
    version: 'v1.6.30',
    date: '2026-10-28',
    title: 'Controle e recuperação do Log',
    summary: 'O histórico administrativo recebeu controles adicionais e registros recuperáveis.',
    items: [
      'Somente o super administrador pode excluir registros da aba Log.',
      'A alteração da preferência pessoal de registro não gera uma entrada no Log.',
      'Ações antigas identificáveis de Camila e Yasmin foram recuperadas a partir do histórico do sistema.'
    ]
  },
  {
    version: 'v1.6.29',
    date: '2026-10-28',
    title: 'Acesso simplificado ao perfil',
    summary: 'O perfil pessoal agora é acessado diretamente pelo nome do usuário.',
    items: [
      'Removida a aba Perfil do menu administrativo.',
      'Ao clicar no próprio nome, administradores e leitores acessam as configurações da conta.'
    ]
  },
  {
    version: 'v1.6.28',
    date: '2026-10-28',
    title: 'Perfis e histórico administrativo',
    summary: 'Mais autonomia para os usuários e rastreabilidade das alterações administrativas.',
    items: [
      'Novo perfil pessoal para alterar foto, senha e dados opcionais da conta.',
      'Nova aba Log, exclusiva para administradores, com data, horário, responsável e ação realizada.',
      'Removida a identificação visual desnecessária das avaliações que não entram no placar.'
    ]
  },
  {
    version: 'v1.6.27',
    date: '2026-10-23',
    title: 'Controle administrativo das leituras',
    summary: 'Avaliações podem permanecer publicadas sem contar no placar de leitores.',
    items: [
      'Na aba Avaliações, administradores podem remover ou incluir individualmente uma leitura no placar.',
      'A nota e o comentário continuam visíveis mesmo quando a leitura não é contabilizada.',
      'A alteração atualiza imediatamente o total do colaborador e o ranking de leitores.'
    ]
  },
  {
    version: 'v1.6.26',
    date: '2026-10-23',
    title: 'Avaliações acessíveis pelo acervo',
    summary: 'O resumo de avaliações agora aparece em todos os livros e abre os comentários.',
    items: [
      'Todos os livros exibem cinco estrelas, média e quantidade de avaliações, inclusive quando o total é zero.',
      'Ao clicar nas avaliações, o leitor pode consultar as notas e os comentários daquele livro.'
    ]
  },
  {
    version: 'v1.6.25',
    date: '2026-10-23',
    title: 'Avaliações visíveis no acervo',
    summary: 'Notas dos livros e leituras contabilizadas com mais contexto.',
    items: [
      'Média, estrelas e quantidade de avaliações aparecem diretamente abaixo de cada capa, no estilo de lojas de livros.',
      'A nota em estrelas continua obrigatória na devolução e o comentário permanece opcional.',
      'Uma leitura só entra no total e no ranking quando a avaliação também possui um resumo ou opinião.'
    ]
  },
  {
    version: 'v1.6.24',
    date: '2026-08-03',
    title: 'Bitrix e automações restritos',
    summary: 'Recursos sensíveis agora são exclusivos do super admin.',
    items: [
      'Somente o super admin pode encaminhar avisos exclusivos ao Bitrix24.',
      'Administradores comuns continuam enviando notificações somente dentro do Biblio.',
      'A aba Automações e suas configurações agora aparecem somente para o super admin.'
    ]
  },
  {
    version: 'v1.6.23',
    date: '2026-08-03',
    title: 'Correção no reajuste de prazo',
    summary: 'O prazo de empréstimos ativos volta a ser salvo corretamente.',
    items: [
      'Reajustar prazo não tenta mais aprovar novamente um empréstimo já ativo.',
      'O novo prazo aceita entre 1 e 90 dias e reinicia os lembretes de vencimento.'
    ]
  },
  {
    version: 'v1.6.22',
    date: '2026-07-30',
    title: 'Envio opcional para o Bitrix24',
    summary: 'Cada mensagem pode permanecer somente no Biblio ou também seguir para o Bitrix24.',
    items: [
      'Avisos exclusivos ganharam o controle “Enviar no Bitrix?”.',
      'Cada automação possui sua própria preferência entre Biblio ou Biblio + Bitrix.',
      'O envio e o registro da notificação no Biblio continuam obrigatórios.'
    ]
  },
  {
    version: 'v1.6.21',
    date: '2026-07-30',
    title: 'Dias com concordância correta',
    summary: 'A variável de prazo agora retorna uma expressão completa.',
    items: [
      'A variável {dias} exibe “1 dia” no singular e “N dias” nos demais casos.',
      'Mensagens antigas com “{dias} dia(s)” são corrigidas automaticamente para evitar repetição.'
    ]
  },
  {
    version: 'v1.6.20',
    date: '2026-07-30',
    title: 'Identificação obrigatória do remetente',
    summary: 'Os avisos agora mostram automaticamente quem realizou o envio.',
    items: [
      'A linha “Enviado por” usa o nome do administrador autenticado e não pode ser editada.',
      'No Bitrix24, “Enviado por:” aparece em negrito e vermelho, seguido do nome normal do administrador.',
      'Dentro do Biblio, o aviso e a identificação do remetente também são exibidos por padrão.',
      'Automações usam o administrador que salvou a configuração; enquanto não forem salvas novamente, aparecem como enviadas pelo Sistema.'
    ]
  },
  {
    version: 'v1.6.19',
    date: '2026-07-30',
    title: 'Alerta visual no Bitrix24',
    summary: 'O cabeçalho dos avisos ficou mais fácil de identificar.',
    items: [
      'O título vermelho “Aviso da Biblioteca” agora exibe um símbolo de alerta em cada lado.'
    ]
  },
  {
    version: 'v1.6.18',
    date: '2026-07-30',
    title: 'Cabeçalho padrão das notificações',
    summary: 'Avisos no Bitrix24 agora recebem um cabeçalho destacado e fixo.',
    items: [
      'Todas as mensagens enviadas ao Bitrix24 usam o cabeçalho vermelho e em negrito “Aviso da Biblioteca”.',
      'Os avisos gerais e exclusivos não permitem mais alterar o título.',
      'As automações agora exibem somente o campo Mensagem, com título definido automaticamente.'
    ]
  },
  {
    version: 'v1.6.17',
    date: '2026-07-30',
    title: 'Variáveis individuais restauradas',
    summary: 'Mais liberdade para montar os avisos exclusivos.',
    items: [
      'Os atalhos {livro}, {dias} e {data_devolucao} voltaram ao card de variáveis.',
      'A variável agrupada {emprestimo} continua disponível junto às variáveis individuais.'
    ]
  },
  {
    version: 'v1.6.16',
    date: '2026-07-30',
    title: 'Atalhos de variáveis no aviso',
    summary: 'O aviso exclusivo ficou mais simples e rápido de preencher.',
    items: [
      'As variáveis agora são botões que inserem o campo exatamente na posição do cursor.',
      'O aviso exclusivo passou a ter apenas o campo Mensagem.',
      'A variável {emprestimo} reúne livro, data de devolução e dias restantes de todos os empréstimos ativos.'
    ]
  },
  {
    version: 'v1.6.15',
    date: '2026-07-30',
    title: 'Variáveis nos avisos exclusivos',
    summary: 'Avisos manuais agora podem usar dados do usuário e do empréstimo.',
    items: [
      'Avisos exclusivos substituem variáveis de usuário, email, livro, dias restantes e data de devolução.',
      'O formulário permite selecionar um empréstimo ativo para preencher os dados do livro.',
      'Um novo card ao lado do aviso explica todas as variáveis disponíveis.',
      'A criação de automações extras foi temporariamente desabilitada.'
    ]
  },
  {
    version: 'v1.6.14',
    date: '2026-07-30',
    title: 'Central de automações',
    summary: 'Mensagens automáticas configuráveis para empréstimos e fila.',
    items: [
      'Nova aba Automações com ativação individual, mensagens editáveis e regras personalizadas.',
      'Automação configurável para empréstimos próximos do vencimento.',
      'Automação para avisar o próximo da fila assim que o livro for devolvido.',
      'A logo Biblio agora mostra ou esconde as abas do menu administrativo.'
    ]
  },
  {
    version: 'v1.6.13',
    date: '2026-07-30',
    title: 'Avisos exclusivos no Bitrix24',
    summary: 'Integração liberada para todos os destinatários cadastrados.',
    items: [
      'Administradores podem enviar avisos exclusivos para qualquer usuário no Biblio e no Bitrix24.',
      'O destinatário no Bitrix24 é localizado pelo mesmo email cadastrado no Biblio.'
    ]
  },
  {
    version: 'v1.6.12',
    date: '2026-07-30',
    title: 'Aviso exclusivo no Bitrix24',
    summary: 'Teste de integração entre o Biblio e o chat corporativo.',
    items: [
      'Avisos exclusivos enviados ao usuário Rafael também são encaminhados ao chat do Bitrix24.',
      'O administrador recebe a confirmação do envio ou uma mensagem de falha da integração.'
    ]
  },
  {
    version: 'v1.6.11',
    date: '2026-07-30',
    title: 'Reajuste de prazo',
    summary: 'Mais controle sobre os empréstimos ativos.',
    items: [
      'Administradores podem reajustar os dias de empréstimo de um livro.',
      'O novo prazo pode ser definido entre 1 e 90 dias.'
    ]
  },
  {
    version: 'v1.6.10',
    date: '2026-06-01',
    title: 'Texto de presença',
    summary: 'Ajuste fino no status online de usuários.',
    items: [
      'Status online agora mostra quantos minutos se passaram.'
    ]
  },
  {
    version: 'v1.6.9',
    date: '2026-06-01',
    title: 'Presença de usuários',
    summary: 'Ajuste na exibição da última atividade.',
    items: [
      'Último online mostra minutos ou horas nas primeiras 24 horas.',
      'Após 24 horas, exibe data e hora completas.'
    ]
  },
  {
    version: 'v1.6.8',
    date: '2026-06-01',
    title: 'Status online',
    summary: 'Melhoria visual na aba Usuários.',
    items: [
      'Usuários ativos nos últimos 5 minutos aparecem como online agora.'
    ]
  },
  {
    version: 'v1.6.7',
    date: '2026-06-01',
    title: 'Usuários mais rastreáveis',
    summary: 'Melhorias na administração de usuários.',
    items: [
      'Aba Usuários mostra última vez online.',
      'Aba Usuários ganhou busca por nome ou email.'
    ]
  },
  {
    version: 'v1.6.6',
    date: '2026-05-15',
    title: 'Menu administrativo',
    summary: 'Ajuste no menu do painel em computadores.',
    items: [
      'Novo toggle para esconder ou mostrar abas do menu admin.',
      'Preferência fica salva no navegador.'
    ]
  },
  {
    version: 'v1.6.5',
    date: '2026-05-13',
    title: 'Gestão de feedback',
    summary: 'Controle administrativo para limpar registros de feedback.',
    items: [
      'Administradores podem excluir sugestões.',
      'Administradores podem excluir avaliações.'
    ]
  },
  {
    version: 'v1.6.4',
    date: '2026-05-13',
    title: 'Modais mais seguros',
    summary: 'Ajuste para evitar fechamento acidental de janelas.',
    items: [
      'Cliques fora dos modais nao fecham mais a janela.',
      'Fechamento continua pelos botoes proprios.'
    ]
  },
  {
    version: 'v1.6.3',
    date: '2026-05-13',
    title: 'Sessão mais estável',
    summary: 'Ajuste para manter login ativo ao recarregar a página.',
    items: [
      'Sessão persistente corrigida para recarregamentos com F5 e Ctrl+F5.',
      'Leitura do token de acesso ficou mais robusta.'
    ]
  },
  {
    version: 'v1.6.2',
    date: '2026-05-13',
    title: 'Catálogo mais prático',
    summary: 'Melhorias na experiência de leitura e descoberta de livros.',
    items: [
      'Saudação muda conforme horário: bom dia, boa tarde ou boa noite.',
      'Frase de incentivo muda a cada acesso.',
      'Botão Me surpreenda recomenda um livro aleatório.',
      'Botão Enviar sugestão ficou mais destacado.'
    ]
  },
  {
    version: 'v1.6.1',
    date: '2026-05-13',
    title: 'Ajustes administrativos',
    summary: 'Melhorias visuais e histórico de mudanças para administradores.',
    items: [
      'Nova aba Updates para acompanhar novidades do sistema.',
      'Categorias em Configurações agora aparecem como etiquetas.',
      'Cadastro de categoria ficou mais compacto.'
    ]
  },
  {
    version: 'v1.6.0',
    date: '2026-05-13',
    title: 'Sugestões, avaliações e avisos',
    summary: 'Novas ferramentas para feedback dos usuários e comunicação da biblioteca.',
    items: [
      'Usuários podem enviar sugestões pelo catálogo.',
      'Administradores têm abas de Sugestões e Avaliações.',
      'Devolução agora pede nota de 1 a 5 e comentário opcional.',
      'Livros exibem média de avaliações.',
      'Avisos exclusivos por usuário e aviso geral da biblioteca.'
    ]
  },
  {
    version: 'v1.5.0',
    date: '2026-05-13',
    title: 'Configurações e categorias',
    summary: 'Organização das opções administrativas em área própria.',
    items: [
      'Nova aba Configurações.',
      'Cadastro de categorias pelo admin.',
      'Cadastro de livro usa dropdown de categoria.',
      'Busca em tempo real no catálogo por título, autor ou categoria.'
    ]
  },
  {
    version: 'v1.4.0',
    date: '2026-05-12',
    title: 'Login e primeiro acesso',
    summary: 'Fluxo de acesso mais controlado para usuários e administradores.',
    items: [
      'Removido acesso sem login.',
      'Usuários criados por admin recebem senha temporária.',
      'Primeiro acesso obriga cadastro de código e troca de senha.',
      'Administradores entram direto no painel.'
    ]
  }
];
