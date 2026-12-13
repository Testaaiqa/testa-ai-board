# Testa Aí Board

Plataforma gratuita do canal Testa ai QA para quem está começando em qualidade de
software treinar o dia a dia de uma empresa de verdade, sozinho ou em equipe.

É um quadro de tarefas estilo empresa, inspirado no fluxo de trabalho de QA, sem
usar a marca de nenhuma ferramenta existente. Os cards são somente em texto, sem
foto e sem anexo, para o custo ficar em zero. Cada card carrega a regra de ouro do
canal: pré-condição, dado de teste e resultado esperado bem explícitos.

Colunas do quadro, nesta ordem:

1. Backlog
2. Em andamento, a coluna do dev
3. Em testes
4. Validação de negócio
5. Concluído

## O que já funciona no MVP

- Cadastro simples com nome, e-mail fictício e senha curta de treino, sem confirmação.
- Aviso claro na tela para usar e-mail fictício e senha de treino, nunca senha real.
- Login, logout e sessão persistente por cookie seguro.
- Espaço pessoal criado automaticamente, já com cards de exemplo de QA.
- Criar equipe, entrar por código de convite curto, listar equipes, trocar de
  equipe, ver membros e copiar o código.
- Somente membros acessam os cards da equipe, com validação no servidor.
- Dono pode excluir a equipe. Membro comum não pode.
- Criar, editar, excluir e mover cards, arrastando no computador e com botões de
  voltar e avançar no celular.
- Card com título, descrição, tipo, prioridade, responsável, etiquetas,
  pré-condição, dado de teste, resultado esperado e evidência em texto.
- Comentários em texto no card, com autor e data.
- Busca por texto e filtro por tipo e responsável.
- Indicadores no topo: total de cards, em testes, bugs abertos e concluídos.
- Interface responsiva, pensada para o celular também.

## Mini curso Agile

A seção **Agile** fica em destaque na navegação, na página inicial e em um banner
no quadro, com a chamada para quem está começando agora aprender Scrum com Agile
sem sair da plataforma.

O mini curso tem 5 módulos e 16 aulas curtas:

1. **O mapa do time**: PO, PM, Scrum Master, desenvolvedores, QA e qualidade,
   stakeholders e usuários, com a diferença entre PO e PM sem confundir.
2. **As cerimônias sem mistério**: Sprint Planning, Daily Scrum, refinamento do
   backlog, Sprint Review e Sprint Retrospective, cada uma com objetivo, quem
   participa, duração típica, entrada, saída, o que o QA faz, erro comum de
   iniciante e exemplo de fala curta.
3. **Artefatos e fluxo no quadro**: Product Backlog, Sprint Backlog, incremento,
   meta da sprint, definição de pronto, critérios de aceite e as colunas do
   Testa Aí Board ligadas ao fluxo real.
4. **O QA dentro da sprint**: shift left, pré-condição, dado de teste e resultado
   esperado, reportar bug, reteste, evidência, validação de negócio e comunicação
   de risco sem travar o time.
5. **Simulação de uma sprint**: linha do tempo dia a dia de uma funcionalidade de
   login atravessando cerimônias e colunas, mais checklist do QA iniciante.

Quem está deslogado pode ver a chamada e ler a estrutura do curso. Depois do
cadastro de treino, cada aula pode ser marcada como concluída, a barra de
progresso fica salva por usuário no servidor e o quiz final de 6 perguntas guarda
o melhor resultado. O quiz tem correção imediata com explicação simples, sem nota
oficial, sem certificado e sem promessa de emprego.

## Stack

- Next.js com App Router e React.
- CSS próprio, sem Tailwind.
- Neon Postgres com o pacote `@neondatabase/serverless`.
- Senha guardada só com hash forte, usando scrypt com salt do Node.
- Sessão em cookie httpOnly, com o token guardado no banco só como hash.

## Modelo de dados do MVP

Para validar a ideia gastando zero, todo o estado da plataforma fica em um único
documento JSON. Com a variável `DATABASE_URL` configurada, esse documento fica na
tabela `app_state` do Neon Postgres, criada automaticamente na primeira chamada.
Cada escrita confere uma coluna de versão e tenta de novo se outra escrita chegar
ao mesmo tempo, para uma pessoa não apagar a alteração da outra.

Sem `DATABASE_URL`, o estado fica no arquivo local `.data/db.json`. Isso serve
apenas para desenvolver no computador. Em produção, na Vercel, a variável
`DATABASE_URL` é obrigatória, porque o disco da Vercel não guarda arquivo entre
uma chamada e outra.

Se a plataforma crescer, o passo seguinte é separar o documento em tabelas de
usuários, equipes, membros, cards e comentários.

## Como rodar no computador

Pré-requisito: Node 20 ou mais novo. O projeto foi testado com Node 24.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 e crie uma conta de treino. Sem `DATABASE_URL`, os
dados ficam em `.data/db.json` e a interface mostra o aviso de modo local.

Para testar já com o Neon no computador, copie `.env.example` para `.env.local`,
cole a sua connection string e rode `npm run dev` de novo.

## Como criar o banco no Neon

1. Crie uma conta gratuita em https://neon.tech
2. Crie um projeto novo, por exemplo `testaaiqa-board`.
3. No painel do projeto, abra a área de conexão e copie a connection string
   completa, que começa com `postgresql://`.
4. Guarde esse valor como segredo. Ele é a variável `DATABASE_URL`.
5. Não precisa criar tabela na mão. A plataforma cria a tabela `app_state`
   sozinha na primeira chamada.

## Como publicar na Vercel

1. Suba esta pasta para um repositório no GitHub.
2. Crie uma conta gratuita em https://vercel.com e clique em adicionar projeto.
3. Importe o repositório do Testa Aí Board. A Vercel reconhece o Next.js sozinha,
   sem precisar mudar comando de build.
4. Antes do primeiro deploy, abra as configurações de variáveis de ambiente do
   projeto e cadastre `DATABASE_URL` com a connection string do Neon.
5. Faça o deploy. A Vercel entrega uma URL pública do projeto.
6. Abra a URL, crie uma conta de treino e confira se o quadro carrega com os
   cards de exemplo. Se carregar, o Neon está conectado.

Alternativa: na própria Vercel, na aba de armazenamento do projeto, dá para criar
um banco Neon integrado e a variável `DATABASE_URL` entra quase sozinha. Mesmo
assim, confira se a variável existe antes de publicar.

## Variáveis de ambiente

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `DATABASE_URL` | Sim, em produção | Connection string do Neon Postgres |

Veja `.env.example`. Nunca coloque segredo no código nem envie a connection
string para ninguém.

## Limites do MVP

- Cadastro é de treino: e-mail fictício, sem confirmação e sem recuperação de
  senha. Quem esquecer a senha de treino cria outra conta.
- Cards são só texto. Sem foto, sem anexo e sem upload, por decisão de custo zero.
- O estado inteiro em um documento JSON atende bem turmas e equipes pequenas.
  Com muito volume, o caminho é normalizar as tabelas no Postgres.
- Sem notificações, sem menções e sem histórico de alterações do card.
- Nome da plataforma: Testa Aí Board.

## Scripts

```bash
npm run dev    # desenvolvimento local
npm run build  # build de produção
npm run start  # roda o build de produção
```

Qualidade, automação, estratégia. Testar é cuidar da qualidade. Testa aí, QA!
