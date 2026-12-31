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
