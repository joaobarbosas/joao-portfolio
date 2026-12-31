'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';

const copy = {
  en: {
    title: 'Example of the automated process',
    lead: 'Simplified simulation of a loan application being entered by a bot. The bank, the customer and the values are fictional.',
    bank: 'Loan application entry',
    fields: ['Customer', 'Registration', 'Amount', 'Installments'],
    values: ['Marlene Duarte', '40817-2', '3,250.00', '84'],
    log: 'Execution log',
    steps: [
      'Access to the bank’s system',
      'Credit margin checked',
      'Application filled in',
      'No response from the bank',
      'New attempt',
      'Application submitted',
    ],
    again: 'Run again',
  },
  pt: {
    title: 'Exemplo do processo automatizado',
    lead: 'Simulação simplificada da digitação de uma proposta por um robô. O banco, a cliente e os valores são fictícios.',
    bank: 'Digitação de proposta',
    fields: ['Cliente', 'Matrícula', 'Valor', 'Parcelas'],
    values: ['Marlene Duarte', '40817-2', '3.250,00', '84'],
    log: 'Registro da execução',
    steps: [
      'Acesso ao sistema do banco',
      'Margem consultada',
      'Proposta preenchida',
      'Banco sem resposta',
      'Nova tentativa',
      'Proposta enviada',
    ],
    again: 'Executar novamente',
  },
};

/** Plays once when it scrolls into view. Without JavaScript or with reduced motion, it shows the finished run. */
export function AutomationDemo({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [form, setForm] = useState(t.values);
  const [done, setDone] = useState(t.steps.length);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const run = useRef(0);

  async function play() {
    const id = ++run.current;
    const wait = (ms: number) => new Promise<boolean>((r) => window.setTimeout(() => r(run.current === id), ms));
    setRunning(true);
    setForm(t.values.map(() => ''));
    setDone(0);
    if (!(await wait(700))) return;
    setDone(1);
    if (!(await wait(900))) return;
    setDone(2);
    for (let i = 0; i < t.values.length; i++) {
      for (let n = 1; n <= t.values[i].length; n++) {
        if (!(await wait(55))) return;
        setForm((f) => f.map((v, k) => (k === i ? t.values[i].slice(0, n) : v)));
      }
      if (!(await wait(180))) return;
    }
    for (const [step, ms] of [
      [3, 400],
      [4, 1500],
      [5, 1000],
      [6, 900],
    ]) {
      if (!(await wait(ms))) return;
      setDone(step);
    }
    setRunning(false);
  }

  const start = useRef(play);
  useEffect(() => {
    const el = root.current;
    const current = run;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        void start.current();
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      current.current++;
    };
  }, []);

  return (
    <div className="demo">
      <h4>{t.title}</h4>
      <p>{t.lead}</p>
      <div className="desk" ref={root}>
        <div className="bank">
          <p className="bar">{t.bank}</p>
          <dl>
            {t.fields.map((f, i) => (
              <div key={f}>
                <dt>{f}</dt>
                <dd>{form[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="log">
          <p>{t.log}</p>
          <ol>
            {t.steps.map((s, i) => (
              <li key={s} className={i < done ? undefined : 'todo'}>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <button type="button" onClick={play} disabled={running}>
        {t.again}
      </button>
    </div>
  );
}
