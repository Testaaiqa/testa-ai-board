// Conteúdo do mini curso Agile do Testa Aí Board.
// Linguagem simples, foco em quem está começando em QA e ligação direta
// com o quadro da plataforma. Sem nota oficial, sem certificado e sem
// promessa de emprego: é treino para entender o dia a dia de uma equipe ágil.

export const AGILE_MODULES = [
  {
    id: "mapa-do-time",
    number: "01",
    category: "Papéis",
    title: "O mapa do time",
    summary:
      "Antes das cerimônias, entenda quem é quem. Quando você sabe quem decide, quem constrói, quem testa e quem destrava, a reunião deixa de ser um monte de sigla e vira conversa de trabalho.",
    lessons: [
      {
        id: "papeis-do-time",
        title: "Quem é quem na equipe ágil",
        minutes: 6,
        intro:
          "Pense na equipe como um time de futebol pequeno. Cada pessoa tem uma função principal, mas todo mundo joga pelo mesmo resultado: entregar algo útil, com qualidade, para quem usa o sistema.",
        cards: [
          {
            title: "PO, Product Owner",
            badge: "Prioridade",
            tone: "badge-ciano",
            text: "É a voz do produto e do negócio dentro do time. Decide o que é mais importante agora, ordena o backlog, explica a regra e aceita ou não a entrega na validação de negócio.",
          },
          {
            title: "PM, Product Manager",
            badge: "Estratégia",
            tone: "badge-violeta",
            text: "Cuida da visão maior do produto, mercado, métricas, comunicação com áreas e, em muitas empresas, prazo e expectativa de lançamento. Nem toda equipe tem PM separado do PO.",
          },
          {
            title: "Scrum Master",
            badge: "Destrava",
            tone: "badge-verde",
            text: "É a pessoa que ajuda o time a trabalhar bem no Scrum. Conduz e protege as cerimônias, ensina o processo e remove impedimentos. Não é chefe do time e não distribui tarefa como gerente.",
          },
          {
            title: "Time de desenvolvimento",
            badge: "Constrói",
            tone: "badge-ciano",
            text: "São as pessoas que constroem a solução: dev front-end, dev back-end, mobile, dados e outras especialidades. No Scrum, QA também faz parte do time de desenvolvimento, porque qualidade não é uma etapa separada no fim.",
          },
          {
            title: "QA e qualidade",
            badge: "Previne e testa",
            tone: "badge-ambar",
            text: "O QA ajuda a entender a regra, levanta cenários, prepara dados, testa, reporta bug com evidência, faz reteste e comunica risco. Qualidade é responsabilidade do time inteiro, e o QA é a pessoa especialista em enxergar o que pode dar errado.",
          },
          {
            title: "Stakeholders e usuários",
            badge: "Quem usa",
            tone: "badge-neutro",
            text: "Stakeholder é qualquer pessoa interessada no produto: área de negócio, suporte, cliente, liderança. Usuário é quem usa de verdade. A Review existe para ouvir essas pessoas cedo, antes do problema crescer.",
          },
        ],
        bullets: [
          "Quem decide prioridade: o PO, ouvindo negócio, usuários e time.",
          "Quem cuida de visão, comunicação e expectativa maior: o PM, quando esse papel existe.",
          "Quem destrava impedimento e cuida do processo: o Scrum Master.",
          "Quem constrói: o time de desenvolvimento, com QA dentro dele.",
          "Quem testa e previne defeito: o QA, com ajuda de todo o time.",
        ],
        qaFocus:
          "Para o QA iniciante, o mapa evita a pergunta errada para a pessoa errada. Dúvida de regra e prioridade vai para o PO. Impedimento de acesso, ambiente ou processo vai para o Scrum Master. Dúvida técnica de implementação vai para o dev. Risco de qualidade você comunica para o time inteiro, com evidência.",
        example:
          "Fala curta de QA: PO, quando a senha estiver errada três vezes, a conta bloqueia ou só mostra aviso? Preciso dessa regra para fechar o critério de aceite.",
      },
      {
        id: "po-x-pm",
        title: "PO e PM sem confundir",
        minutes: 4,
        intro:
          "PO e PM parecem a mesma coisa porque os dois falam de produto. A diferença prática é o tamanho do olhar. O PO olha a próxima entrega e o backlog do time. O PM olha o produto como um todo, o mercado e o caminho de médio prazo.",
        bullets: [
          "PO: o que entra agora, em que ordem, com qual regra e qual critério de aceite.",
          "PM: para onde o produto vai, quais métricas importam, como comunicar lançamento e como alinhar áreas.",
          "Em empresa pequena, uma pessoa só pode fazer os dois papéis. Pergunte quem decide prioridade na sua equipe.",
          "Prazo não nasce de chute. Prazo bom nasce de escopo claro, capacidade do time e risco conhecido.",
        ],
        qaFocus:
          "Quando o prazo aperta, o QA não promete milagre. O QA mostra o risco com clareza: o que foi testado, o que não foi, qual bug está aberto e qual impacto pode chegar no usuário.",
        example:
          "Fala curta de QA: consigo validar o caminho principal hoje. O cenário de senha expirada ainda não tem dado de teste, então esse risco continua aberto.",
      },
      {
        id: "scrum-master-e-qa",
        title: "Scrum Master, o cerimonialista que destrava",
        minutes: 4,
        intro:
          "O Scrum Master não é o chefe da Daily e não é secretário de reunião. Ele cuida para o time conseguir trabalhar: cerimônia com objetivo, conversa sem atropelo, impedimento visível e melhoria contínua.",
        bullets: [
          "Conduz ou ajuda a conduzir Planning, Daily, Review e Retrospectiva.",
          "Remove impedimentos: acesso, ambiente, dependência de outra equipe, falta de decisão.",
          "Protege o time de interrupção desnecessária durante a sprint.",
          "Ensina Scrum para o time e para a empresa, sem transformar processo em burocracia.",
        ],
        qaFocus:
          "Se o ambiente de testes caiu, se falta acesso, se o dado de teste não existe ou se ninguém decide a regra, isso é impedimento. Avise cedo na Daily e peça ajuda ao Scrum Master, em vez de esperar o fim da sprint.",
        example:
          "Fala curta de QA: estou travado no reteste porque o ambiente de testes está fora do ar desde ontem. Preciso de ajuda para destravar ou de uma decisão sobre o risco.",
      },
    ],
  },
  {
    id: "cerimonias",
    number: "02",
    category: "Cerimônias",
    title: "As cerimônias sem mistério",
    summary:
      "Cerimônia não é reunião por reunião. Cada uma tem um objetivo, uma entrada e uma saída. Se você sabe o objetivo, sabe o que falar e o que levar pronto.",
    lessons: [
      {
        id: "sprint-planning",
        title: "Sprint Planning, o plano da sprint",
        minutes: 6,
        intro:
          "A Planning abre a sprint. O time olha o backlog priorizado, entende a meta, escolhe o que cabe no período e quebra o trabalho em passos. É o momento de perguntar antes de construir errado.",
        ceremony: {
          objective: "Montar um plano realista para a sprint e definir a meta da sprint.",
          participants: "PO, Scrum Master, devs e QA. PM e stakeholders podem participar quando faz sentido.",
          duration: "Até 8 horas para sprint de um mês. Na prática, muitas equipes fazem de 1 a 4 horas, conforme o tamanho da sprint.",
          input: "Product Backlog priorizado, capacidade do time, aprendizados da sprint anterior e meta desejada.",
          output: "Sprint Backlog, meta da sprint e um plano inicial de como entregar.",
        },
        bullets: [
          "O QA pergunta regra, exceção, dado de teste, ambiente e critério de aceite.",
          "Card grande demais precisa ser quebrado. Card confuso precisa de refinamento.",
          "Se não dá para testar, não está pronto para entrar sem risco assumido.",
        ],
        qaFocus:
          "Leve cenários positivos e negativos na cabeça. Pergunte o que acontece no erro, no vazio, no limite e na permissão negada. Isso é shift left: pensar qualidade antes do código.",
        mistake:
          "Erro comum de iniciante: ficar calado na Planning e só descobrir a dúvida quando o card já está em testes.",
        example:
          "Fala curta de QA: para esse card de login, já temos usuário bloqueado e usuário sem permissão para testar? Se não, eu preparo o dado antes do dev terminar.",
      },
      {
        id: "daily-scrum",
        title: "Daily Scrum, o pulso do dia",
        minutes: 5,
        intro:
          "A Daily é uma conversa curta do time de desenvolvimento para olhar a meta da sprint e ajustar o plano do dia. Não é relatório para chefe e não é reunião para resolver tudo na hora.",
        ceremony: {
          objective: "Inspecionar o progresso rumo à meta da sprint e adaptar o plano das próximas 24 horas.",
          participants: "Time de desenvolvimento, incluindo QA. Scrum Master ajuda a manter o foco. PO pode participar quando o time combina.",
          duration: "15 minutos, todos os dias da sprint.",
          input: "Quadro atualizado, impedimentos e o que mudou desde ontem.",
          output: "Plano do dia ajustado e impedimentos visíveis para tratar depois da Daily.",
        },
        bullets: [
          "Fale do card e da meta, não só de você. O time precisa enxergar o fluxo.",
          "Atualize o quadro antes da Daily. Card parado na coluna errada conta uma história errada.",
          "Problema longo vira conversa depois da Daily, com as pessoas certas.",
        ],
        qaFocus:
          "Conte o que testou, o que vai testar, qual bug bloqueia e qual risco apareceu. Seja curto, concreto e com nome do card.",
        mistake:
          "Erro comum de iniciante: falar só testei ontem e vou testar hoje, sem dizer card, resultado e impedimento.",
        example:
          "Fala curta de QA: ontem validei o login com senha inválida e abri um bug de mensagem errada. Hoje faço o reteste quando o dev subir a correção. Estou travado só no dado de usuário bloqueado.",
      },
      {
        id: "refinamento",
        title: "Refinamento do backlog, preparar antes",
        minutes: 6,
        intro:
          "Refinamento é o trabalho de deixar os próximos cards claros antes da Planning. Não é uma cerimônia oficial do Scrum Guide, mas é uma prática muito comum e muito valiosa para o QA.",
        ceremony: {
          objective: "Entender, quebrar e preparar itens do backlog para entrarem em uma sprint futura sem confusão.",
          participants: "PO, devs, QA e Scrum Master quando ajuda. PM e negócio entram para explicar regra.",
          duration: "Sessões curtas e frequentes, muitas vezes de 45 a 90 minutos por semana, conforme a equipe.",
          input: "Itens do Product Backlog ainda grandes, vagos ou com regra incompleta.",
          output: "Cards menores, critérios de aceite claros, dúvidas respondidas e riscos mapeados.",
        },
        bullets: [
          "Critério de aceite bom é testável: dá para dizer passou ou não passou.",
          "Pré-condição, dado de teste e resultado esperado nascem aqui, não no fim.",
          "Pergunte pelo caminho feliz e pelos caminhos tristes: erro, vazio, duplicado, sem permissão e limite.",
        ],
        qaFocus:
          "Refinamento é onde o QA economiza retrabalho. Uma pergunta boa aqui evita bug, retrabalho e discussão no fim da sprint.",
        mistake:
          "Erro comum de iniciante: aceitar card com título bonito e nenhuma regra escrita, achando que depois alguém explica.",
        example:
          "Fala curta de QA: esse card diz melhorar o checkout. Melhorar como, para quem e como a gente sabe que melhorou? Vamos escrever o critério antes de estimar.",
      },
      {
        id: "sprint-review",
        title: "Sprint Review, mostrar e ouvir",
        minutes: 5,
        intro:
          "A Review fecha a parte de entrega da sprint. O time mostra o incremento funcionando, ouve stakeholders e usuários, e ajusta o backlog com o aprendizado. Não é só apresentação bonita, é inspeção de verdade.",
        ceremony: {
          objective: "Inspecionar o incremento, coletar feedback e adaptar o Product Backlog.",
          participants: "Time Scrum, stakeholders e usuários convidados. PO conduz a conversa de produto.",
          duration: "Até 4 horas para sprint de um mês. Muitas equipes fazem de 45 a 90 minutos.",
          input: "Incremento pronto, meta da sprint, evidências e itens que não ficaram prontos.",
          output: "Feedback registrado, backlog ajustado e próximos passos mais claros.",
        },
        bullets: [
          "Mostre funcionando, com dado realista de treino e cenário completo.",
          "Item não pronto volta para o backlog. Não finja que ficou pronto.",
          "Feedback novo vira card, dúvida ou decisão do PO. Não fica só na conversa.",
        ],
        qaFocus:
          "O QA ajuda a demonstrar o fluxo, explica o que foi validado e aponta risco residual com honestidade. Evidência boa aqui é roteiro curto, dado usado e resultado observado.",
        mistake:
          "Erro comum de iniciante: esconder bug conhecido na Review para a entrega parecer perfeita.",
        example:
          "Fala curta de QA: o fluxo principal de compra passou. O cupom expirado ainda mostra mensagem genérica, o bug está aberto e o risco é baixo para o lançamento de treino.",
      },
      {
        id: "sprint-retrospective",
        title: "Sprint Retrospective, melhorar o jeito de trabalhar",
        minutes: 5,
        intro:
          "A Retrospectiva olha para o processo, não para culpar pessoas. O time conversa sobre o que ajudou, o que atrapalhou e escolhe uma melhoria concreta para a próxima sprint.",
        ceremony: {
          objective: "Inspecionar pessoas, interações, processo e ferramentas, e escolher melhorias.",
          participants: "Time Scrum: PO, Scrum Master, devs e QA.",
          duration: "Até 3 horas para sprint de um mês. Muitas equipes fazem de 45 a 90 minutos.",
          input: "Experiência da sprint, impedimentos, dados simples do fluxo e combinados anteriores.",
          output: "Uma ou poucas ações de melhoria com dono e prazo, para acompanhar na próxima sprint.",
        },
        bullets: [
          "Fale de fato e impacto, não de culpa. Exemplo: ambiente caiu duas vezes e atrasou o reteste.",
          "Melhoria boa é pequena, visível e com responsável.",
          "Se a ação da retro anterior não aconteceu, pergunte por quê antes de criar outra.",
        ],
        qaFocus:
          "Leve evidência do processo: bug que voltou, card que entrou sem critério, dado que faltou, ambiente que caiu. Proponha um combinado testável para a próxima sprint.",
        mistake:
          "Erro comum de iniciante: transformar a retro em lista de reclamações sem ação, dono e acompanhamento.",
        example:
          "Fala curta de QA: três cards entraram sem dado de teste. Minha proposta é o refinamento fechar com dado e resultado esperado escritos no card.",
      },
    ],
  },
  {
    id: "artefatos-e-fluxo",
    number: "03",
    category: "Artefatos",
    title: "Artefatos e fluxo no quadro",
    summary:
      "Artefato é a informação que o time usa para decidir. No Testa Aí Board, cada artefato aparece como card, coluna, comentário e evidência escrita.",
    lessons: [
      {
        id: "backlogs-e-incremento",
        title: "Product Backlog, Sprint Backlog e incremento",
        minutes: 5,
        intro:
          "O Product Backlog é a lista viva de tudo que o produto pode precisar, ordenada por prioridade. O Sprint Backlog é o recorte escolhido para a sprint, com a meta e o plano. O incremento é o resultado pronto e utilizável ao fim do trabalho.",
        bullets: [
          "Product Backlog: tudo que pode ser feito, do mais importante para o menos importante agora.",
          "Sprint Backlog: o que o time escolheu para esta sprint, mais a meta e o plano.",
          "Incremento: entrega pronta, testada e dentro da definição de pronto. Não é código solto sem validação.",
          "Meta da sprint: a frase que explica por que esta sprint importa. Ela ajuda a decidir quando surge imprevisto.",
        ],
        qaFocus:
          "No quadro, Backlog guarda o futuro. Em andamento mostra construção. Em testes mostra validação do QA. Validação de negócio mostra aceite da regra. Concluído só recebe o que virou incremento de verdade.",
        example:
          "Exemplo simples: meta da sprint é permitir login seguro. O incremento é o login funcionando, com erro tratado, teste feito e validação de negócio aprovada.",
      },
      {
        id: "definicao-de-pronto",
        title: "Definição de pronto e critérios de aceite",
        minutes: 6,
        intro:
          "Critério de aceite diz o que aquele card precisa fazer. Definição de pronto diz o padrão de qualidade que todo card precisa cumprir antes de ser chamado de pronto. Um é do item, o outro é do time.",
        bullets: [
          "Critério de aceite: dado um usuário ativo, quando ele informa senha errada, então vê mensagem clara e continua na tela de login.",
          "Definição de pronto pode incluir código revisado, teste feito, evidência escrita, bug crítico fechado e validação de negócio.",
          "Sem critério, o QA testa no achismo. Sem definição de pronto, cada pessoa chama pronto de um jeito.",
          "Card em Concluído sem evidência é só opinião. Card concluído com evidência é entrega rastreável.",
        ],
        qaFocus:
          "Use o trio do canal em todo card importante: pré-condição, dado de teste e resultado esperado. Ele transforma critério bonito em teste executável por outra pessoa.",
        example:
          "Fala curta de QA: antes de mover para Concluído, falta a evidência do reteste e a validação de negócio. Sem isso, para mim ainda não está pronto.",
      },
      {
        id: "colunas-do-board",
        title: "As colunas do Testa Aí Board no fluxo real",
        minutes: 4,
        intro:
          "As colunas contam a história do trabalho. Mover card não é enfeite: é comunicação para o time inteiro saber onde a entrega está e onde travou.",
        bullets: [
          "Backlog: ideia, tarefa ou bug esperando prioridade e refinamento.",
          "Em andamento: coluna do dev, construção acontecendo. QA já pode preparar cenário e dado.",
          "Em testes: QA executando, registrando evidência, abrindo bug e fazendo reteste.",
          "Validação de negócio: PO ou negócio conferindo se a regra entregue é a regra combinada.",
          "Concluído: pronto de verdade, com critério atendido, evidência e aceite.",
        ],
        qaFocus:
          "Card que volta de Em testes para Em andamento precisa de comentário claro: passo a passo, dado usado, resultado esperado, resultado obtido e impacto. Bug bem reportado anda mais rápido.",
        example:
          "Comentário bom no card: retestei com maria@exemplo.com e senha errada. Esperado: mensagem Senha incorreta. Obtido: tela branca. Ambiente de testes, hoje às 10h.",
      },
    ],
  },
  {
    id: "qa-na-sprint",
    number: "04",
    category: "QA na sprint",
    title: "O QA dentro da sprint",
    summary:
      "QA bom não espera o card cair no colo no último dia. QA bom entra cedo, pergunta, prepara dado, testa em camadas e comunica risco enquanto ainda dá tempo de decidir.",
    lessons: [
      {
        id: "shift-left",
        title: "Shift left, qualidade desde o começo",
        minutes: 5,
        intro:
          "Shift left significa trazer qualidade para a esquerda do fluxo, ou seja, para o começo. Em vez de testar só no fim, o QA participa do refinamento, da Planning e da construção.",
        bullets: [
          "No refinamento: pergunta regra, exceção e critério de aceite.",
          "Na Planning: aponta risco, dado necessário e tamanho real do teste.",
          "Durante o desenvolvimento: prepara cenário, massa de dados e teste automatizado quando faz sentido.",
          "Em testes: executa, registra evidência e faz reteste rápido quando a correção chega.",
        ],
        qaFocus:
          "Defeito encontrado na conversa custa minutos. Defeito encontrado em produção custa confiança. Shift left é prevenção com pergunta boa e registro claro.",
        example:
          "Pergunta de shift left: o que acontece se o usuário clicar duas vezes em Pagar? A gente cobra uma vez ou duas?",
      },
      {
        id: "trio-bug-reteste",
        title: "Trio, bug, reteste e evidência",
        minutes: 6,
        intro:
          "A regra de ouro do Testa ai QA cabe em qualquer cerimônia: pré-condição, dado de teste e resultado esperado. Com o trio, outra pessoa executa e chega à mesma conclusão.",
        bullets: [
          "Pré-condição: o que precisa estar pronto antes, como conta ativa, ambiente e permissão.",
          "Dado de teste: o dado exato, como e-mail fictício, produto, cupom e valor.",
          "Resultado esperado: o que deve acontecer, sem margem para interpretação.",
          "Bug: título claro, passo a passo, esperado, obtido, ambiente, impacto e evidência em texto.",
          "Reteste: repetir o cenário original e também olhar o entorno, para garantir que a correção não quebrou outra coisa.",
        ],
        qaFocus:
          "Evidência em texto bem escrita fecha a conversa. Diga onde testou, com qual dado, o que fez, o que esperava e o que viu. Sem foto também dá para provar, quando a escrita é precisa.",
        example:
          "Bug bem reportado: ao aplicar cupom expirado no checkout, o total zera. Esperado: manter o total e mostrar Cupom expirado. Dado: produto de 100 reais e cupom VENCEU10.",
      },
      {
        id: "risco-sem-travar",
        title: "Comunicar risco sem travar o time",
        minutes: 5,
        intro:
          "QA não é porteiro que só diz não. QA é a pessoa que mostra o risco, o impacto e as opções, para o time decidir com os olhos abertos.",
        bullets: [
          "Separe fato, impacto e recomendação. Fato: bug aberto no pagamento. Impacto: cliente pode pagar duas vezes. Recomendação: não liberar esse fluxo hoje.",
          "Diga o que foi testado e o que ficou de fora. Cobertura escondida vira surpresa.",
          "Priorize por impacto no usuário e no negócio, não só por quantidade de bug.",
          "Validação de negócio não é carimbo. É a confirmação de que a regra entregue resolve o problema certo.",
        ],
        qaFocus:
          "Quando o prazo aperta, negocie escopo e risco, não qualidade invisível. Cortar cenário de teste sem registrar é assumir risco sem dono.",
        example:
          "Fala curta de QA: o caminho principal está aprovado. O risco aberto é cupom expirado zerando o total. Se liberar assim, o impacto é financeiro. Minha recomendação é corrigir antes da Review.",
      },
    ],
  },
  {
    id: "simulacao",
    number: "05",
    category: "Simulação",
    title: "Simulação de uma sprint",
    summary:
      "Agora junte tudo em uma história só: uma funcionalidade de login atravessando cerimônias, papéis e colunas do quadro durante uma sprint de duas semanas.",
    lessons: [
      {
        id: "sprint-login-dia-a-dia",
        title: "Sprint de login, dia a dia",
        minutes: 7,
        intro:
          "Meta da sprint: permitir login seguro com mensagem clara de erro. O card principal é Login com e-mail e senha. O QA entra desde o refinamento e acompanha o card até a validação de negócio.",
        timeline: [
          {
            when: "Antes da sprint, refinamento",
            text: "PO explica a regra. QA pergunta senha errada, usuário bloqueado, e-mail inexistente e limite de tentativas. Critérios de aceite e trio ficam escritos no card, ainda no Backlog.",
          },
          {
            when: "Segunda, Sprint Planning",
            text: "Time escolhe o card de login e define a meta. QA confirma dado de teste e ambiente. Card entra no Sprint Backlog e depois move para Em andamento quando o dev começa.",
          },
          {
            when: "Terça a quinta, Daily e construção",
            text: "Dev constrói. QA prepara cenários e dados, testa partes prontas e avisa na Daily se algo travar. Bug de mensagem genérica é aberto com passo a passo e evidência.",
          },
          {
            when: "Sexta, Em testes",
            text: "Card chega em Em testes. QA executa caminho feliz, senha errada, usuário bloqueado e campo vazio. Um bug volta para Em andamento com comentário claro. Depois da correção, QA faz reteste.",
          },
          {
            when: "Segunda seguinte, Validação de negócio",
            text: "PO valida a regra com o fluxo funcionando. Se a mensagem e o bloqueio estiverem como combinado, o card avança. Se a regra mudou, novo card nasce no Backlog.",
          },
          {
            when: "Fim da sprint, Review e Retrospectiva",
            text: "Time mostra o login funcionando, ouve feedback e registra aprendizado. Na retro, combina que todo card de autenticação já nasce com dados de usuário bloqueado preparados.",
          },
        ],
        qaFocus:
          "Repare no movimento: o QA não apareceu só em Em testes. Ele perguntou no refinamento, preparou dado na Planning, comunicou na Daily, testou, reportou, retestou, validou e aprendeu na retro.",
        example:
          "Card final em Concluído com evidência: login válido aprovado, senha errada com mensagem clara, usuário bloqueado sem acesso, reteste feito e validação de negócio registrada.",
      },
      {
        id: "checklist-da-sprint",
        title: "Checklist do QA iniciante na sprint",
        minutes: 4,
        intro:
          "Use esta lista como cola do bem nas suas primeiras sprints de treino aqui no Testa Aí Board. Ela transforma cerimônia em ação concreta no quadro.",
        bullets: [
          "Refinamento: regra clara, critério de aceite testável, trio escrito e dúvida respondida.",
          "Planning: meta entendida, card do tamanho certo, dado e ambiente confirmados.",
          "Daily: quadro atualizado, fala curta com card, resultado, próximo passo e impedimento.",
          "Durante a sprint: cenário preparado cedo, bug com passo a passo, reteste rápido e comentário no card.",
          "Validação de negócio: regra conferida com PO, risco residual dito em voz alta e registrado.",
          "Review: incremento mostrado funcionando, feedback virando card ou decisão.",
          "Retrospectiva: um aprendizado virando ação pequena, com dono e acompanhamento.",
        ],
        qaFocus:
          "Se você fizer só uma coisa por cerimônia, faça a pergunta que evita retrabalho e registre a resposta no card. Memória de reunião some. Card bem escrito fica.",
        example:
          "Treino agora: pegue um card do seu espaço pessoal, escreva o trio, mova pela coluna certa e comente como se fosse a Daily de amanhã.",
      },
    ],
  },
];

export const AGILE_LESSONS = AGILE_MODULES.flatMap((module) =>
  module.lessons.map((lesson) => ({ ...lesson, moduleId: module.id, category: module.category })),
);

export const AGILE_LESSON_IDS = AGILE_LESSONS.map((lesson) => lesson.id);

export const AGILE_QUIZ = [
  {
    id: "quiz-po",
    question: "Quem decide a prioridade do que entra primeiro no produto?",
    options: ["O PO, ouvindo negócio, usuários e time", "O Scrum Master, sozinho", "Quem falar mais alto na Daily"],
    answer: 0,
    explanation: "Prioridade é decisão de produto. O PO ordena o backlog e explica a regra para o time.",
  },
  {
    id: "quiz-daily",
    question: "Qual é o objetivo principal da Daily Scrum?",
    options: [
      "Prestar contas para o chefe",
      "Olhar a meta da sprint e ajustar o plano do dia",
      "Resolver todos os bugs em 15 minutos",
    ],
    answer: 1,
    explanation: "A Daily é curta, do time, e serve para inspecionar progresso e adaptar o plano. Problema longo continua depois, com as pessoas certas.",
  },
  {
    id: "quiz-scrum-master",
    question: "O Scrum Master é principalmente a pessoa que:",
    options: [
      "Distribui tarefa e cobra prazo como gerente",
      "Testa tudo no lugar do QA",
      "Ajuda o time a trabalhar bem, conduz cerimônias e remove impedimentos",
    ],
    answer: 2,
    explanation: "Scrum Master cuida do processo e destrava o time. Não é chefe e não substitui dev nem QA.",
  },
  {
    id: "quiz-refinamento",
    question: "No refinamento, qual pergunta ajuda mais o QA?",
    options: [
      "Qual é o critério de aceite e o que acontece no erro?",
      "Posso deixar para perguntar no fim da sprint?",
      "Quem vai ser culpado se der bug?",
    ],
    answer: 0,
    explanation: "Refinamento bom deixa regra, exceção, dado de teste e resultado esperado claros antes da construção.",
  },
  {
    id: "quiz-review",
    question: "Na Sprint Review, o time deve:",
    options: [
      "Esconder bug conhecido para parecer perfeito",
      "Mostrar o incremento funcionando, ouvir feedback e ajustar o backlog",
      "Falar só de processo interno",
    ],
    answer: 1,
    explanation: "Review é inspeção da entrega com stakeholders e usuários. Feedback vira aprendizado e backlog ajustado.",
  },
  {
    id: "quiz-pronto",
    question: "Um card só deve ir para Concluído quando:",
    options: [
      "O dev terminou de codar, mesmo sem teste",
      "Alguém moveu o card sem comentar nada",
      "Critério atendido, teste feito, evidência registrada e validação combinada cumprida",
    ],
    answer: 2,
    explanation: "Pronto de verdade é incremento validado. Sem evidência e sem aceite, o card ainda conta uma história incompleta.",
  },
];
