import type { Localized } from '../i18n';

/**
 * One step of a project's flow. Rendered as the architecture diagram.
 */
export type Stage = {
  label: Localized<string>;
  tech: string | Localized<string>;
  note?: Localized<string>;
};

/** A real excerpt from the repository: source code or documented program output. */
export type Artifact = {
  kind: 'code' | 'output';
  file: string;
  /** First line number of the excerpt in the source file (code only). */
  start?: number;
  /** Line numbers (as in the source file) to emphasize. */
  highlight?: number[];
  caption: Localized<string>;
  text: string;
};

export type Project = {
  slug: string;
  name: string;
  repo: string;
  kind: Localized<string>;
  stack: string[];
  summary: Localized<string>;
  artifact: Artifact;
  flow: Stage[];
  context: Localized<string>;
  problem: Localized<string>;
  decisions: { title: Localized<string>; body: Localized<string> }[];
  quality: Localized<string[]>;
  limitations: Localized<string[]>;
};

/**
 * Every statement below is taken from the repository's README or source code
 * (checked November 2026). Do not add metrics or features the repository
 * does not document.
 */
export const projects: Project[] = [
  {
    slug: 'bankradar',
    name: 'BankRadar',
    repo: 'https://github.com/joaobarbosas/BankRadar',
    kind: { en: 'Backend automation', pt: 'Automação backend' },
    stack: ['C#', '.NET 10', 'Playwright', 'Dapper', 'MySQL', 'xUnit', 'GitHub Actions'],
    summary: {
      en: 'A .NET console application that reads public credit-rate data from the Central Bank of Brazil, stores each collection in MySQL and emails an alert when a monthly rate drops below a threshold.',
      pt: 'Aplicação console em .NET que lê taxas de crédito públicas do Banco Central do Brasil, grava cada coleta no MySQL e envia um alerta por e-mail quando uma taxa mensal fica abaixo de um limite.',
    },
    artifact: {
      kind: 'code',
      file: 'Services/RateParser.cs',
      start: 5,
      highlight: [14, 15],
      caption: { en: 'Ambiguous numbers are rejected, not guessed.', pt: 'Números ambíguos são rejeitados, não adivinhados.' },
      text: `/// <summary>Parses non-negative rates as displayed by the Brazilian source.</summary>
public static class RateParser
{
    public static bool TryParse(string? text, out decimal rate)
    {
        rate = 0m;
        if (string.IsNullOrWhiteSpace(text)) return false;
        var normalized = text.Trim();
        if (normalized.EndsWith('%')) normalized = normalized[..^1].TrimEnd();
        // Group separators are intentionally unsupported to avoid ambiguous values.
        if (normalized.Contains(',') && normalized.Contains('.')) return false;
        normalized = normalized.Replace(',', '.');
        return decimal.TryParse(normalized, NumberStyles.AllowDecimalPoint,
            CultureInfo.InvariantCulture, out rate);
    }
}`,
    },
    flow: [
      {
        label: { en: 'Source', pt: 'Fonte' },
        tech: { en: 'Central Bank of Brazil', pt: 'Banco Central do Brasil' },
        note: { en: 'Public page, table rendered in the browser', pt: 'Página pública, tabela renderizada no navegador' },
      },
      {
        label: { en: 'Collect', pt: 'Coleta' },
        tech: 'Playwright, Chromium',
        note: { en: 'Reads institution names and rates', pt: 'Lê instituições e taxas' },
      },
      {
        label: { en: 'Parse', pt: 'Leitura' },
        tech: 'RateParser',
        note: { en: 'Comma or dot decimals, rejects ambiguity', pt: 'Vírgula ou ponto, rejeita ambiguidade' },
      },
      {
        label: { en: 'Persist', pt: 'Persistência' },
        tech: { en: 'Dapper to MySQL', pt: 'Dapper para MySQL' },
        note: { en: 'Parameterized INSERT per record', pt: 'INSERT parametrizado por registro' },
      },
      {
        label: { en: 'Evaluate', pt: 'Avaliação' },
        tech: 'RateAlertPolicy',
        note: { en: 'Monthly rate below 2%?', pt: 'Taxa mensal abaixo de 2%?' },
      },
      {
        label: { en: 'Notify', pt: 'Alerta' },
        tech: 'SMTP',
        note: { en: 'Email only when the rule fires', pt: 'E-mail só quando a regra dispara' },
      },
    ],
    context: {
      en: 'Credit rates published by the Central Bank of Brazil change over time, and following them by hand means opening the same page, reading the same table and comparing numbers. BankRadar does this on its own and only sends an email when there is something to see.',
      pt: 'As taxas de crédito publicadas pelo Banco Central mudam com o tempo, e acompanhá-las manualmente significa abrir a mesma página, ler a mesma tabela e comparar números. O BankRadar faz isso sozinho e só envia um e-mail quando há algo para ver.',
    },
    problem: {
      en: 'The data sits in a table rendered in the browser, the values use Brazilian number formatting, and the useful output is a decision (“is any monthly rate below 2%?”), not a spreadsheet.',
      pt: 'Os dados estão em uma tabela renderizada no navegador, os valores usam formatação numérica brasileira e o resultado útil é uma decisão (“alguma taxa mensal está abaixo de 2%?”), e não uma planilha.',
    },
    decisions: [
      {
        title: { en: 'A real browser for a dynamic page', pt: 'Um navegador real para uma página dinâmica' },
        body: {
          en: 'The source table is rendered client-side, so a plain HTTP request is not enough. Playwright drives Chromium and reads the rows once the page has rendered.',
          pt: 'A tabela de origem é renderizada no cliente, então uma requisição HTTP simples não basta. O Playwright controla o Chromium e lê as linhas depois que a página termina de renderizar.',
        },
      },
      {
        title: { en: 'Parsing as a pure, defensive function', pt: 'Parsing como função pura e defensiva' },
        body: {
          en: 'RateParser.TryParse accepts a comma or a dot as the decimal separator and an optional % suffix, but rejects values containing both separators instead of guessing which one groups thousands. Negative or malformed input returns false rather than a guessed number.',
          pt: 'RateParser.TryParse aceita vírgula ou ponto como separador decimal e um sufixo % opcional, mas rejeita valores com os dois separadores em vez de adivinhar qual deles agrupa os milhares. Entradas negativas ou malformadas retornam false, nunca um número presumido.',
        },
      },
      {
        title: { en: 'The business rule is isolated from I/O', pt: 'A regra de negócio fica isolada do I/O' },
        body: {
          en: 'The alert threshold lives in RateAlertPolicy, a small static function with no network, database or SMTP dependency. That separation is what makes the rule testable on its own.',
          pt: 'O limite de alerta fica em RateAlertPolicy, uma função estática pequena, sem dependência de rede, banco ou SMTP. É essa separação que permite testar a regra de forma isolada.',
        },
      },
      {
        title: { en: 'Parameterized SQL through Dapper', pt: 'SQL parametrizado com Dapper' },
        body: {
          en: 'Records are inserted with Dapper using named parameters, a light data layer, with no SQL assembled through string concatenation.',
          pt: 'Os registros são inseridos com Dapper usando parâmetros nomeados, uma camada de dados leve, sem SQL montado por concatenação de strings.',
        },
      },
      {
        title: { en: 'Configuration stays outside the code', pt: 'Configuração fora do código' },
        body: {
          en: 'Database and SMTP credentials come from environment variables (BANKRADAR_DB_CONNECTION, BANKRADAR_SMTP_*). SMTP settings are only required when an alert actually fires.',
          pt: 'As credenciais de banco e SMTP vêm de variáveis de ambiente (BANKRADAR_DB_CONNECTION, BANKRADAR_SMTP_*). As configurações de SMTP só são exigidas quando um alerta realmente dispara.',
        },
      },
    ],
    quality: {
      en: [
        '16 xUnit test cases cover the alert threshold and rate parsing: decimal separators, percent suffixes, unavailable, malformed and negative values, and overflow.',
        'GitHub Actions restores, builds and runs the test project on every push and pull request.',
        'The tests deliberately stop at the I/O boundary: the Central Bank website, MySQL and SMTP are not exercised.',
      ],
      pt: [
        '16 casos de teste xUnit cobrem o limite de alerta e o parsing das taxas: separadores decimais, sufixo de porcentagem, valores indisponíveis, malformados e negativos, e overflow.',
        'O GitHub Actions restaura, compila e executa o projeto de testes a cada push e pull request.',
        'Os testes param propositalmente na fronteira de I/O: o site do Banco Central, o MySQL e o SMTP não são exercitados.',
      ],
    },
    limitations: {
      en: [
        'The source URL contains a fixed historical date instead of a configurable period.',
        'Collection depends on specific HTML selectors and will break if the page changes.',
        'Rows are inserted without deduplication.',
        'The 2% monthly threshold is hardcoded.',
        'Chromium runs with a visible window (Headless = false), so a desktop environment is required.',
      ],
      pt: [
        'A URL de origem tem uma data histórica fixa em vez de um período configurável.',
        'A coleta depende de seletores HTML específicos e quebra se a página mudar.',
        'Os registros são inseridos sem deduplicação.',
        'O limite de 2% ao mês está fixo no código.',
        'O Chromium abre com janela visível (Headless = false), então é preciso um ambiente com interface gráfica.',
      ],
    },
  },
  {
    slug: 'python-code-review-lab',
    name: 'Python Code Review Lab',
    repo: 'https://github.com/joaobarbosas/python-code-review-lab',
    kind: { en: 'Developer tooling', pt: 'Ferramenta para desenvolvedores' },
    stack: ['Python 3.11+', 'ast', 'argparse', 'pytest', 'Ruff', 'GitHub Actions'],
    summary: {
      en: 'A read-only command-line tool that scans a repository for Python syntax errors without executing any of its code, and reports findings as versioned JSON for CI pipelines.',
      pt: 'Ferramenta de linha de comando, somente leitura, que procura erros de sintaxe Python em um repositório sem executar nenhum código dele e gera relatórios em JSON versionado para pipelines de CI.',
    },
    artifact: {
      kind: 'output',
      file: 'README.md, Python 3.12',
      caption: {
        en: 'Actual output for a broken file, as documented in the repository. Exit code 1.',
        pt: 'Saída real para um arquivo quebrado, documentada no repositório. Exit code 1.',
      },
      text: `$ printf 'def broken(:\\n' > /tmp/review-lab-example/broken.py
$ code-review-lab /tmp/review-lab-example
{
  "schema_version": 1,
  "files_analyzed": 1,
  "errors_found": 1,
  "findings": [
    {
      "path": "broken.py",
      "kind": "syntax",
      "message": "invalid syntax",
      "line": 1,
      "column": 12
    }
  ]
}`,
    },
    flow: [
      {
        label: { en: 'Input', pt: 'Entrada' },
        tech: 'code-review-lab <path>',
        note: { en: 'Any local repository', pt: 'Qualquer repositório local' },
      },
      {
        label: { en: 'Traverse', pt: 'Varredura' },
        tech: { en: 'Deterministic walk', pt: 'Percurso determinístico' },
        note: { en: 'Skips ignored directories and symlinks', pt: 'Ignora diretórios excluídos e symlinks' },
      },
      {
        label: { en: 'Read', pt: 'Leitura' },
        tech: 'tokenize.open',
        note: { en: 'Honors encoding declarations', pt: 'Respeita declarações de encoding' },
      },
      {
        label: { en: 'Parse', pt: 'Análise' },
        tech: 'ast.parse',
        note: { en: 'Never imports or executes', pt: 'Nunca importa nem executa' },
      },
      {
        label: { en: 'Report', pt: 'Relatório' },
        tech: { en: 'Typed dataclasses', pt: 'Dataclasses tipadas' },
        note: { en: 'Findings with line and column', pt: 'Achados com linha e coluna' },
      },
      {
        label: { en: 'Output', pt: 'Saída' },
        tech: { en: 'JSON and exit code', pt: 'JSON e código de saída' },
        note: { en: '0 clean · 1 syntax · 2 operational', pt: '0 limpo · 1 sintaxe · 2 operacional' },
      },
    ],
    context: {
      en: 'A repository can carry broken Python files that no test ever imports: old scripts, examples, rarely used modules. They stay broken until someone tries to run them.',
      pt: 'Um repositório pode carregar arquivos Python quebrados que nenhum teste importa: scripts antigos, exemplos, módulos pouco usados. Eles continuam quebrados até alguém tentar executá-los.',
    },
    problem: {
      en: 'Find those files safely. Importing a module runs its code, so the check has to work on source text alone, behave identically on every run and give a CI step an unambiguous answer.',
      pt: 'Encontrar esses arquivos com segurança. Importar um módulo executa o código dele, então a verificação precisa trabalhar só com o texto-fonte, se comportar igual a cada execução e dar ao CI uma resposta sem ambiguidade.',
    },
    decisions: [
      {
        title: { en: 'Parse, never execute', pt: 'Analisar, nunca executar' },
        body: {
          en: 'Files are parsed with the standard-library ast module. Target modules are never imported, and a dedicated test guards that guarantee.',
          pt: 'Os arquivos são analisados com o módulo ast da biblioteca padrão. Os módulos analisados nunca são importados, e um teste específico protege essa garantia.',
        },
      },
      {
        title: { en: 'Exit codes a pipeline can trust', pt: 'Exit codes confiáveis para o pipeline' },
        body: {
          en: '0 means clean, 1 means at least one syntax error, 2 means an operational failure such as an invalid path or an unreadable file. Operational failures take priority, so a broken scan never looks like a clean one.',
          pt: '0 significa limpo, 1 significa ao menos um erro de sintaxe e 2 significa falha operacional, como caminho inválido ou arquivo ilegível. Falhas operacionais têm prioridade, então uma varredura com problema nunca parece limpa.',
        },
      },
      {
        title: { en: 'Deterministic, versioned output', pt: 'Saída determinística e versionada' },
        body: {
          en: 'Traversal order is deterministic, paths are relative and POSIX-style, and every report carries a schema_version so consumers can detect format changes.',
          pt: 'A ordem de varredura é determinística, os caminhos são relativos no estilo POSIX e todo relatório traz um schema_version para que quem consome o JSON perceba mudanças de formato.',
        },
      },
      {
        title: { en: 'Defensive file handling', pt: 'Tratamento defensivo de arquivos' },
        body: {
          en: 'Encoding declarations are honored through tokenize.open, unreadable files become findings instead of crashes, and symlinks are skipped to avoid leaving the scan tree or looping.',
          pt: 'Declarações de encoding são respeitadas com tokenize.open, arquivos ilegíveis viram achados em vez de travar a execução e symlinks são ignorados para não sair da árvore analisada nem entrar em loop.',
        },
      },
      {
        title: { en: 'Zero runtime dependencies', pt: 'Nenhuma dependência em runtime' },
        body: {
          en: 'Only the standard library is used at runtime. pytest and Ruff are development dependencies.',
          pt: 'Em runtime, apenas a biblioteca padrão. pytest e Ruff são dependências de desenvolvimento.',
        },
      },
    ],
    quality: {
      en: [
        '23 pytest tests built on temporary directories: clean and invalid syntax, ignored directories, encodings, read and traversal failures, symlinks, invalid roots, ordering, exit codes and the no-execution guarantee.',
        'Ruff lint and format checks.',
        'A GitHub Actions workflow runs the checks on Python 3.11, 3.12, 3.13 and 3.14.',
      ],
      pt: [
        '23 testes pytest com diretórios temporários: sintaxe válida e inválida, diretórios ignorados, encodings, falhas de leitura e varredura, symlinks, raízes inválidas, ordenação, exit codes e a garantia de não execução.',
        'Verificações de lint e formatação com Ruff.',
        'Um workflow do GitHub Actions executa as verificações em Python 3.11, 3.12, 3.13 e 3.14.',
      ],
    },
    limitations: {
      en: [
        'Syntax only: no logic bugs, type errors, undefined names or vulnerable dependencies.',
        'Parsing is not a sandbox; very large or deeply nested files can still consume CPU and memory.',
        'Symlink checks are best-effort and do not protect against filesystem races.',
        '.gitignore rules are not interpreted; the list of ignored directories is fixed.',
        'Files are processed sequentially and read fully into memory.',
      ],
      pt: [
        'Apenas sintaxe: não detecta bugs de lógica, erros de tipo, nomes indefinidos nem dependências vulneráveis.',
        'Análise não é sandbox; arquivos muito grandes ou profundamente aninhados ainda podem consumir CPU e memória.',
        'A verificação de symlinks é de melhor esforço e não protege contra condições de corrida no sistema de arquivos.',
        'Regras do .gitignore não são interpretadas; a lista de diretórios ignorados é fixa.',
        'Os arquivos são processados em sequência e lidos inteiros na memória.',
      ],
    },
  },
  {
    slug: 'thoughts-manager',
    name: 'Thoughts Manager',
    repo: 'https://github.com/joaobarbosas/toughts',
    kind: { en: 'Full stack web application', pt: 'Aplicação web full stack' },
    stack: ['Node.js', 'Express', 'Handlebars', 'Sequelize', 'MySQL 8', 'bcryptjs', 'node:test'],
    summary: {
      en: 'A server-rendered Node.js application with user accounts and personal notes, where every edit and delete is scoped to the signed-in user, with tests proving one user can’t change another’s data.',
      pt: 'Aplicação Node.js renderizada no servidor, com contas de usuário e anotações pessoais, em que toda edição e exclusão é restrita ao usuário autenticado, com testes que comprovam que ninguém altera os dados de outra pessoa.',
    },
    artifact: {
      kind: 'code',
      file: 'controllers/ToughtController.js',
      start: 107,
      highlight: [110, 112, 125, 127],
      caption: {
        en: 'Every lookup and update is scoped to the session user; anything else is a 404.',
        pt: 'Toda busca e atualização é restrita ao usuário da sessão; o resto vira 404.',
      },
      text: `static async updateTought(req, res) {
  const id = req.params.id;

  const tought = await Tought.findOne({ where: { id: id, UserId: req.session.userid }, raw: true });

  if (!tought) return res.sendStatus(404);
  res.render("toughts/edit", { tought });
}

static async updateToughtSave(req, res) {
  const id = req.body.id;

  const tought = {
    title: req.body.title,
  };

  try {
    const [updated] = await Tought.update(tought, {
      where: { id: id, UserId: req.session.userid },
    });
    if (!updated) return res.sendStatus(404);`,
    },
    flow: [
      {
        label: { en: 'Request', pt: 'Requisição' },
        tech: { en: 'Browser, HTML forms', pt: 'Navegador, formulários HTML' },
        note: { en: 'Session cookie: HttpOnly, SameSite=Lax', pt: 'Cookie de sessão: HttpOnly, SameSite=Lax' },
      },
      {
        label: { en: 'Route', pt: 'Rota' },
        tech: 'Express router',
        note: { en: 'Auth and thoughts routes', pt: 'Rotas de autenticação e anotações' },
      },
      {
        label: { en: 'Guard', pt: 'Proteção' },
        tech: 'checkAuth',
        note: { en: 'No session → /login', pt: 'Sem sessão → /login' },
      },
      {
        label: { en: 'Handle', pt: 'Controller' },
        tech: 'ToughtController',
        note: { en: 'Create, edit, delete, search', pt: 'Criar, editar, excluir, buscar' },
      },
      {
        label: { en: 'Query', pt: 'Consulta' },
        tech: { en: 'Sequelize to MySQL', pt: 'Sequelize para MySQL' },
        note: { en: 'where { id, UserId }', pt: 'where { id, UserId }' },
      },
      {
        label: { en: 'Render', pt: 'Renderização' },
        tech: 'Handlebars',
        note: { en: 'Server-rendered HTML', pt: 'HTML renderizado no servidor' },
      },
    ],
    context: {
      en: 'A classic account-based web application: people register, sign in and manage short notes (“thoughts”) that can be searched and filtered.',
      pt: 'Uma aplicação web clássica baseada em contas: as pessoas se cadastram, entram e gerenciam anotações curtas (os “pensamentos”) que podem ser buscadas e filtradas.',
    },
    problem: {
      en: 'When I came back to this project, I found that a signed-in user could change another person’s notes by crafting a request by hand. I changed the queries to also check who owns the record and added regression tests.',
      pt: 'Ao voltar a este projeto, encontrei uma falha: um usuário autenticado conseguia alterar anotações de outra pessoa montando uma requisição manualmente. Corrigi as consultas para verificar também o dono do registro e adicionei testes de regressão.',
    },
    decisions: [
      {
        title: { en: 'Ownership is enforced in the query', pt: 'A autorização fica na própria consulta' },
        body: {
          en: 'The edit form, the update and the delete all filter by both the record id and the session user’s id. When nothing matches, the update returns 404 instead of touching someone else’s row.',
          pt: 'O formulário de edição, a atualização e a exclusão filtram pelo id do registro e pelo id do usuário da sessão. Quando nada corresponde, a atualização retorna 404 em vez de alterar o registro de outra pessoa.',
        },
      },
      {
        title: { en: 'Hardened session cookies', pt: 'Cookies de sessão protegidos' },
        body: {
          en: 'Session cookies are HttpOnly and SameSite=Lax. In production they also set Secure, which requires HTTPS behind a trusted reverse proxy.',
          pt: 'Os cookies de sessão são HttpOnly e SameSite=Lax. Em produção, também usam Secure, o que exige HTTPS atrás de um proxy reverso confiável.',
        },
      },
      {
        title: { en: 'Hashed passwords', pt: 'Senhas com hash' },
        body: {
          en: 'Passwords are hashed with bcryptjs before they are stored.',
          pt: 'As senhas passam por hash com bcryptjs antes de serem armazenadas.',
        },
      },
      {
        title: { en: 'Explicit configuration', pt: 'Configuração explícita' },
        body: {
          en: 'Database settings and a random SESSION_SECRET of at least 32 characters come from the environment, loaded with Node’s built-in --env-file flag. .env files are ignored by Git.',
          pt: 'As configurações do banco e um SESSION_SECRET aleatório com pelo menos 32 caracteres vêm do ambiente, carregados com a flag nativa --env-file do Node. Arquivos .env são ignorados pelo Git.',
        },
      },
    ],
    quality: {
      en: [
        'Ownership regression tests run with npm test.',
        'An HTTP/MySQL smoke test covers startup, registration, login and CRUD, and checks that a second user can neither open the edit form nor update someone else’s thought.',
        'GitHub Actions provisions an isolated MySQL 8 service for that test. Locally it only runs with RUN_MYSQL_TESTS=1, against a disposable database.',
      ],
      pt: [
        'Testes de regressão de autorização executados com npm test.',
        'Um smoke test HTTP/MySQL cobre inicialização, cadastro, login e CRUD, e verifica que um segundo usuário não consegue abrir o formulário de edição nem alterar a anotação de outra pessoa.',
        'O GitHub Actions sobe um serviço MySQL 8 isolado para esse teste. Localmente, ele só roda com RUN_MYSQL_TESTS=1 e em um banco descartável.',
      ],
    },
    limitations: {
      en: [
        'No dedicated CSRF tokens.',
        'No login rate limiting and no password reset.',
        'Password hashing is synchronous.',
        'Sessions are stored on the file system.',
      ],
      pt: [
        'Não há tokens CSRF dedicados.',
        'Não há limite de tentativas de login nem recuperação de senha.',
        'O hash de senha é síncrono.',
        'As sessões ficam salvas em arquivos.',
      ],
    },
  },
  {
    slug: 'surfhouseweb',
    name: 'SurfHouseWeb',
    repo: 'https://github.com/joaobarbosas/SurfHouseWeb',
    kind: { en: 'Frontend · interaction', pt: 'Frontend · interação' },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Canvas API', 'Playwright'],
    summary: {
      en: 'A demonstration landing page whose hero is an image sequence drawn on canvas as you scroll, 193 frames driven by scroll position instead of a video element being seeked.',
      pt: 'Landing page demonstrativa cujo hero é uma sequência de imagens desenhada em canvas conforme a rolagem, 193 frames controlados pela posição do scroll, em vez de um vídeo sendo avançado.',
    },
    artifact: {
      kind: 'code',
      file: 'components/scroll-hero.tsx',
      start: 29,
      highlight: [34, 42],
      caption: {
        en: 'Cover-fit drawing, scheduled only when something changes.',
        pt: 'Desenho em cover-fit, agendado só quando algo muda.',
      },
      text: `const draw = () => {
  raf = 0
  if (disposed) return
  const img = frames[targetIndex]
  if (!img?.complete || !img.naturalWidth) return
  const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
  const width = img.naturalWidth * scale
  const height = img.naturalHeight * scale
  ctx.drawImage(img, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)
  canvas.style.opacity = '1'
  currentIndexRef.current = targetIndex
}
const scheduleDraw = () => {
  if (!disposed && !raf) raf = requestAnimationFrame(draw)
}`,
    },
    flow: [
      {
        label: { en: 'Input', pt: 'Entrada' },
        tech: { en: 'Scroll position', pt: 'Posição da rolagem' },
        note: { en: 'Scroll and resize events', pt: 'Eventos de scroll e resize' },
      },
      {
        label: { en: 'Map', pt: 'Mapeamento' },
        tech: { en: 'Frame index', pt: 'Índice do quadro' },
        note: { en: 'Progress → frame 0–192', pt: 'Progresso → frame 0–192' },
      },
      {
        label: { en: 'Schedule', pt: 'Agendamento' },
        tech: 'requestAnimationFrame',
        note: { en: 'Only on events, no idle loop', pt: 'Só em eventos, sem loop ocioso' },
      },
      {
        label: { en: 'Draw', pt: 'Desenho' },
        tech: 'Canvas 2D',
        note: { en: 'Cover-fit to the viewport', pt: 'Cover-fit no viewport' },
      },
    ],
    context: {
      en: 'An exercise in cinematic, editorial web design: a full-screen hero that moves with the reader, followed by motion-driven sections, a testimonial carousel and a footer.',
      pt: 'Um exercício de design web cinematográfico e editorial: um hero em tela cheia que acompanha a leitura, seguido de seções com movimento, um carrossel de depoimentos e um rodapé.',
    },
    problem: {
      en: 'Seeking a video element on every scroll event is unreliable for frame-accurate scrubbing. The effect also has to stay responsive, respect reduced-motion preferences and avoid burning CPU when nothing is moving.',
      pt: 'Avançar um elemento de vídeo a cada evento de scroll não é confiável para um controle quadro a quadro. O efeito também precisa ser responsivo, respeitar a preferência por movimento reduzido e não gastar CPU quando nada está se movendo.',
    },
    decisions: [
      {
        title: { en: 'An image sequence on canvas', pt: 'Sequência de imagens em canvas' },
        body: {
          en: 'Scroll progress maps to one of 193 pre-extracted JPEG frames, drawn to an HTML canvas. Each frame is a discrete image, so scrubbing lands on an exact frame every time.',
          pt: 'O progresso do scroll é mapeado para um de 193 frames JPEG extraídos previamente e desenhados em um canvas HTML. Cada frame é uma imagem separada, então o controle sempre cai em um quadro exato.',
        },
      },
      {
        title: { en: 'Render only when something changes', pt: 'Renderizar só quando algo muda' },
        body: {
          en: 'Drawing is scheduled with requestAnimationFrame in response to scroll and resize events, instead of an animation loop running continuously in the background.',
          pt: 'O desenho é agendado com requestAnimationFrame em resposta a eventos de scroll e resize, em vez de um loop de animação rodando o tempo todo em segundo plano.',
        },
      },
      {
        title: { en: 'Cover-fit drawing', pt: 'Desenho em cover-fit' },
        body: {
          en: 'The canvas resizes with the viewport and redraws the active frame with a cover-fit strategy, so the composition holds from 320 px phones to wide desktops.',
          pt: 'O canvas acompanha o tamanho do viewport e redesenha o frame ativo em cover-fit, mantendo a composição de celulares de 320 px a monitores largos.',
        },
      },
      {
        title: { en: 'Reduced motion as a first-class state', pt: 'Movimento reduzido como estado de primeira classe' },
        body: {
          en: 'Visitors who prefer reduced motion get a static first frame, a one-viewport hero and no CSS animation, and initially only that frame is loaded. The component also reacts if the preference changes mid-visit.',
          pt: 'Quem prefere movimento reduzido vê um primeiro frame estático, um hero com a altura de uma tela e nenhuma animação CSS, e inicialmente só esse frame é carregado. O componente também reage se a preferência mudar durante a visita.',
        },
      },
    ],
    quality: {
      en: [
        'Four Playwright tests run in CI at 1440, 390 and 320 px.',
        'They check that every frame is delivered, that there is no horizontal overflow, that the tested flows raise no console or page errors, and that reduced-motion mode stays static.',
        'npm ci, ESLint and the production build pass; the README records the two image-optimization warnings that remain.',
      ],
      pt: [
        'Quatro testes Playwright rodam no CI em 1440, 390 e 320 px.',
        'Eles verificam se todos os frames são entregues, se não há rolagem horizontal, se os fluxos testados não geram erros de console ou de página e se o modo de movimento reduzido permanece estático.',
        'npm ci, ESLint e o build de produção passam; o README registra os dois avisos de otimização de imagem que restam.',
      ],
    },
    limitations: {
      en: [
        'Normal mode preloads all 193 frames (~39 MiB), which is costly in bandwidth and decoded-image memory on phones.',
        'The footage’s author and license aren’t documented, so the site isn’t deployed and no screenshots are published.',
        'The email-capture form is interface only, with no backend behind it.',
        'Testimonials are fictional and labeled as such.',
        'The tests don’t prove cross-browser compatibility, accessibility compliance or performance on physical devices.',
      ],
      pt: [
        'No modo normal, os 193 frames (~39 MiB) são pré-carregados, o que pesa em banda e em memória de imagem decodificada nos celulares.',
        'Autoria e licença das imagens não estão documentadas, então o site não foi publicado e nenhuma captura de tela é divulgada.',
        'O formulário de e-mail é só interface, sem backend.',
        'Os depoimentos são fictícios e estão identificados como tal.',
        'Os testes não comprovam compatibilidade entre navegadores, conformidade de acessibilidade nem desempenho em aparelhos físicos.',
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
