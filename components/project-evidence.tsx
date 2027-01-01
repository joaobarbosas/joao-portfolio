import type { Locale } from '@/lib/i18n';

const rates = {
  en: {
    caption: 'Cases taken from the rate parser tests.',
    head: ['Text on the page', 'Value read'],
    rejected: 'rejected',
  },
  pt: {
    caption: 'Casos retirados dos testes do leitor de taxas.',
    head: ['Texto na página', 'Valor lido'],
    rejected: 'recusado',
  },
};
/** From tests/BankRadar.Tests/RateParserTests.cs */
const cases: [string, string | null][] = [
  ['1,25', '1.25'],
  ['1.25 %', '1.25'],
  ['1.234,56', null],
  ['N/D', null],
];

/** BankRadar: what the parser accepts and what it refuses. */
export function RateCases({ locale }: { locale: Locale }) {
  const t = rates[locale];
  return (
    <figure className="evidence">
      <table>
        <thead>
          <tr>
            {t.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cases.map(([input, value]) => (
            <tr key={input}>
              <td>{input}</td>
              <td className={value ? undefined : 'no'}>{value ?? t.rejected}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}

const fix = {
  en: { caption: 'The fix, in ToughtController.js.', removed: 'Removed', added: 'Added' },
  pt: { caption: 'A correção, em ToughtController.js.', removed: 'Removido', added: 'Adicionado' },
};

/** Thoughts Manager: the query before and after commit 09c7711. */
export function OwnershipFix({ locale }: { locale: Locale }) {
  const t = fix[locale];
  return (
    <figure className="evidence">
      <pre tabIndex={0} role="region" aria-label={t.caption}>
        <code>
          <span>{'Tought.update(tought, {\n'}</span>
          <del>
            <span className="sr-only">{t.removed}: </span>
            {'  where: { id: id }\n'}
          </del>
          <ins>
            <span className="sr-only">{t.added}: </span>
            {'  where: { id: id,\n    '}
            <b>UserId: req.session.userid</b>
            {' }\n'}
          </ins>
          <span>{'})'}</span>
        </code>
      </pre>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}

const change = {
  en: {
    caption: 'How the assistant changes your data.',
    steps: [
      ['Proposal', 'The assistant can only propose. The proposal expires in 24 hours.'],
      ['Review', 'The user confirms, edits or rejects the exact version they read.'],
      ['Execution', 'The change runs only once, in a single transaction. If the data has changed since, it goes back to review.'],
    ],
  },
  pt: {
    caption: 'Como o assistente altera os seus dados.',
    steps: [
      ['Proposta', 'O assistente só pode propor. A proposta vence em 24 horas.'],
      ['Revisão', 'O usuário confirma, edita ou recusa exatamente a versão que leu.'],
      ['Execução', 'A mudança ocorre uma única vez, em uma só transação. Se os dados mudaram nesse meio-tempo, ela volta para a revisão.'],
    ],
  },
};

/** Freedom AI: the rules in ActionService.java, which keep the person in control of every change. */
export function ApprovalSteps({ locale }: { locale: Locale }) {
  const t = change[locale];
  return (
    <figure className="evidence steps">
      <figcaption>{t.caption}</figcaption>
      <ol role="list">
        {t.steps.map(([name, rule]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{rule}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
