import { newId, nowIso } from "./store";

// Cards de exemplo criados no espaco pessoal de quem acabou de se cadastrar.
// Sao situacoes reais do dia a dia de QA, com pre-condicao, dado de teste
// e resultado esperado preenchidos, como manda a regra do canal.
export function exampleCards(teamId, userId) {
  const base = Date.now();
  const make = (index, card) => ({
    id: newId(),
    teamId,
    title: "",
    description: "",
    type: "Tarefa",
    priority: "Média",
    assigneeId: userId,
    tags: [],
    precondition: "",
    testData: "",
    expected: "",
    evidence: "",
    column: "Backlog",
    comments: [],
    createdBy: userId,
    createdAt: nowIso(),
    updatedAt: nowIso(),
    order: base + index,
    ...card,
  });

  return [
    make(1, {
      title: "Caso de teste: cadastro com e-mail já usado",
      description:
        "Conferir se o sistema barra o cadastro quando o e-mail já existe e mostra uma mensagem clara para a pessoa.",
      type: "Caso de teste",
      priority: "Alta",
      tags: ["cadastro", "regressão"],
      precondition: "Já existe uma conta cadastrada com o e-mail qa.teste@exemplo.com.",
      testData: "Nome: Maria Teste. E-mail: qa.teste@exemplo.com. Senha: treino123.",
      expected:
        "O sistema não cria a conta nova e mostra a mensagem de que o e-mail já está em uso, sem apagar os dados digitados.",
      column: "Backlog",
    }),
    make(2, {
      title: "Bug: botão Salvar envia o formulário duas vezes",
      description:
        "Ao clicar rápido duas vezes no botão Salvar, o cadastro é enviado em dobro e aparecem dois registros iguais na lista.",
      type: "Bug",
      priority: "Crítica",
      tags: ["formulário", "duplicidade"],
      precondition: "Usuário logado na tela de cadastro de produto, com o formulário preenchido.",
      testData: "Produto: Teclado mecânico. Preço: 199,90. Estoque: 10.",
      expected:
        "Um único registro criado, botão desabilitado durante o envio e mensagem de sucesso uma vez só.",
      evidence:
        "Reproduzido 3 vezes no ambiente de testes. Passo a passo: preencher, clicar duas vezes rápido em Salvar, abrir a lista e ver o produto duplicado.",
      column: "Backlog",
    }),
    make(3, {
      title: "Dev: tela de checkout com resumo do pedido",
      description:
        "O dev está montando a tela de checkout. Quando ficar pronta, o card vem para Em testes e o QA confere valores, frete e cupom.",
      type: "Tarefa",
      priority: "Alta",
      tags: ["checkout", "loja"],
      precondition: "Carrinho com 2 produtos e usuário logado.",
      testData: "Produto A: 50,00. Produto B: 30,00. Cupom: BEMVINDO10.",
      expected:
        "Resumo mostra subtotal de 80,00, desconto de 8,00 com o cupom e total final conferindo com o frete escolhido.",
      column: "Em andamento",
    }),
    make(4, {
      title: "Testar login com senha inválida",
      description:
        "Validar a mensagem de erro e o comportamento da tela quando a senha está errada, sem revelar se o e-mail existe.",
      type: "Caso de teste",
      priority: "Alta",
      tags: ["login", "segurança"],
      precondition: "Conta ativa cadastrada com o e-mail qa.teste@exemplo.com.",
      testData: "E-mail: qa.teste@exemplo.com. Senha errada: senhaerrada1.",
      expected:
        "Mensagem genérica de e-mail ou senha inválidos, sem entrar no sistema e sem dizer qual dos dois está errado.",
      evidence: "Testado no ambiente de homologação. Mensagem exibida conforme o esperado.",
      column: "Em testes",
    }),
    make(5, {
      title: "Validar regra: frete grátis acima de 150 reais",
      description:
        "A área de negócio precisa confirmar se a regra nova de frete grátis está do jeito que foi combinada antes de ir para produção.",
      type: "Tarefa",
      priority: "Média",
      tags: ["regra de negócio", "frete"],
      precondition: "Loja com a regra de frete grátis ativa no ambiente de testes.",
      testData: "Carrinho 1: total de 149,90. Carrinho 2: total de 150,00. Carrinho 3: total de 210,00.",
      expected:
        "Frete cobrado no carrinho de 149,90 e frete zerado nos carrinhos de 150,00 e 210,00, com o selo de frete grátis visível.",
      evidence: "QA já conferiu os três cenários. Falta só o aceite de negócio.",
      column: "Validação de negócio",
    }),
    make(6, {
      title: "Melhoria: busca sem resultado com sugestão",
      description:
        "Quando a busca não encontra nada, mostrar uma mensagem amigável e sugerir produtos parecidos, em vez de uma tela vazia.",
      type: "Melhoria",
      priority: "Baixa",
      tags: ["busca", "experiência"],
      precondition: "Catálogo com produtos de informática cadastrados.",
      testData: "Termo buscado: xylophone roxo, que não existe no catálogo.",
      expected:
        "Mensagem de nenhum resultado encontrado, com sugestões de produtos parecidos e botão para limpar a busca.",
      evidence: "Validado e aprovado. Comportamento conferido no celular e no computador.",
      column: "Concluído",
    }),
  ];
}
