'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { Icon } from './icon';

type Status = 'waiting' | 'running' | 'done' | 'failed';

const copy = {
  en: {
    title: 'Example of the automated process',
    lead: 'Simplified simulation of a loan application being entered by a bot. The bank, the customer and the values are fictional.',
    form: 'Loan application',
    fields: ['Customer', 'Registration', 'Amount', 'Installments'],
    values: ['Marlene Duarte', '40817-2', '3,250.00', '84'],
    log: 'Execution log',
    steps: [
      'Access to the bank’s system',
      'Credit margin check',
      'Application entry',
      'Submission, first attempt',
      'Submission, second attempt',
    ],
    status: { waiting: 'Waiting', running: 'Running', done: 'Completed', failed: 'No response from the bank' },
    running: 'Running',
    finished: 'Application submitted',
    again: 'Run again',
  },
  pt: {
    title: 'Exemplo do processo automatizado',
    lead: 'Simulação simplificada da digitação de uma proposta por um robô. O banco, a cliente e os valores são fictícios.',
    form: 'Proposta de crédito',
    fields: ['Cliente', 'Matrícula', 'Valor', 'Parcelas'],
    values: ['Marlene Duarte', '40817-2', '3.250,00', '84'],
    log: 'Registro da execução',
    steps: [
      'Acesso ao sistema do banco',
      'Consulta de margem',
      'Digitação da proposta',
      'Envio, primeira tentativa',
      'Envio, segunda tentativa',
    ],
    status: { waiting: 'Aguardando', running: 'Em andamento', done: 'Concluído', failed: 'Sem resposta do banco' },
    running: 'Em execução',
    finished: 'Proposta enviada',
    again: 'Executar novamente',
  },
};

const KEY = 26;
const BETWEEN = 130;
const FAILED_STEP = 3;
/** How long each step of the simulation takes, in ms. The third one is the typing. */
const duration = (chars: number) => [500, 550, chars * KEY + 4 * BETWEEN, 1250, 750];

/** Plays once when it scrolls into view. Without JavaScript or with reduced motion, it shows the finished run. */
export function AutomationDemo({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const steps = duration(t.values.join('').length);
  const [form, setForm] = useState(t.values);
  const [step, setStep] = useState(steps.length);
  const [field, setField] = useState(-1);
  const [announce, setAnnounce] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const run = useRef(0);
  const running = step < steps.length;

  async function play() {
    const id = ++run.current;
    const wait = (ms: number) => new Promise<boolean>((r) => window.setTimeout(() => r(run.current === id), ms));
    setForm(t.values.map(() => ''));
    for (let s = 0; s < steps.length; s++) {
      setStep(s);
      if (s !== 2) {
        if (!(await wait(steps[s]))) return;
        continue;
      }
      for (let i = 0; i < t.values.length; i++) {
        setField(i);
        for (let n = 1; n <= t.values[i].length; n++) {
          if (!(await wait(KEY))) return;
          setForm((f) => f.map((v, k) => (k === i ? t.values[i].slice(0, n) : v)));
        }
        if (!(await wait(BETWEEN))) return;
      }
      setField(-1);
    }
    setStep(steps.length);
    return true;
  }

  async function again() {
    if (running) return;
    setAnnounce('');
    if (await play()) setAnnounce(t.finished);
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
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      current.current++;
    };
  }, []);

  const statusOf = (i: number): Status => (i > step ? 'waiting' : i === step ? 'running' : i === FAILED_STEP ? 'failed' : 'done');
  const elapsed = (i: number) => {
    const s = (steps.slice(0, i + 1).reduce((a, b) => a + b, 0) / 1000).toFixed(1);
    return `${locale === 'pt' ? s.replace('.', ',') : s} s`;
  };

  return (
    <div className="demo">
      <h4>{t.title}</h4>
      <p>{t.lead}</p>
      <div className="app" ref={root}>
        <div className="app-form">
          <p className="app-title">{t.form}</p>
          <dl>
            {t.fields.map((f, i) => (
              <div key={f} className={field === i ? 'typing' : undefined}>
                <dt>{f}</dt>
                <dd>{form[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="app-log">
          <p className="app-title">{t.log}</p>
          <ol role="list">
            {t.steps.map((s, i) => {
              const status = statusOf(i);
              return (
                <li key={s} data-status={status}>
                  <span className="mark">
                    {status === 'done' && <Icon name="check" />}
                    {status === 'failed' && <Icon name="cross" />}
                  </span>
                  <span className="what">
                    {s}
                    <small>{t.status[status]}</small>
                  </span>
                  <span className="when">{i < step && elapsed(i)}</span>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="app-bar">
          <p data-done={!running || undefined}>{running ? t.running : t.finished}</p>
          <button type="button" onClick={again} aria-disabled={running}>
            {t.again}
          </button>
          <span className="sr-only" role="status">
            {announce}
          </span>
          <span className="progress" style={{ transform: `scaleX(${step / steps.length})` }} />
        </div>
      </div>
    </div>
  );
}
