'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';

const copy = {
  en: {
    title: 'You against the bot',
    lead: 'This is roughly what the work looked like. Copy the application into the bank’s system, then let the bot do the same one. The bank, the customer and the numbers are made up.',
    slip: 'Application to enter',
    bank: 'Banco Fictício S.A. - Loan entry v2.3',
    fields: ['Customer', 'Registration', 'Amount', 'Installments'],
    values: ['Marlene Duarte', '40817-2', '3250,00', '84'],
    send: 'Submit',
    skip: 'Just run the bot',
    run: 'Run the bot',
    again: 'Again',
    start: 'The clock starts when you type.',
    typing: 'Clock running.',
    wrong: (f: string) => `Rejected. Check the field: ${f}.`,
    you: (s: string) => `You: ${s} s. Now the bot.`,
    bot: 'Bot typing.',
    stuck: 'The page froze. The bot waits and tries again.',
    done: (b: string, y: string | null) => (y ? `You: ${y} s. Bot: ${b} s, even with the page freezing.` : `Bot: ${b} s, even with the page freezing.`),
    beat: (b: string, y: string) => `You: ${y} s. Bot: ${b} s. You won this one. Now do it all day.`,
  },
  pt: {
    title: 'Tu contra o robô',
    lead: 'O trabalho era mais ou menos assim. Copia a proposta pro sistema do banco e depois deixa o robô fazer a mesma. O banco, a cliente e os números são inventados.',
    slip: 'Proposta pra digitar',
    bank: 'Banco Fictício S.A. - Digitação v2.3',
    fields: ['Cliente', 'Matrícula', 'Valor', 'Parcelas'],
    values: ['Marlene Duarte', '40817-2', '3250,00', '84'],
    send: 'Enviar',
    skip: 'Só rodar o robô',
    run: 'Rodar o robô',
    again: 'De novo',
    start: 'O tempo começa quando tu digitar.',
    typing: 'Valendo.',
    wrong: (f: string) => `Recusada. Confere o campo: ${f}.`,
    you: (s: string) => `Tu: ${s} s. Agora o robô.`,
    bot: 'Robô digitando.',
    stuck: 'A página travou. O robô espera e tenta de novo.',
    done: (b: string, y: string | null) => (y ? `Tu: ${y} s. Robô: ${b} s, mesmo com a página travando.` : `Robô: ${b} s, mesmo com a página travando.`),
    beat: (b: string, y: string) => `Tu: ${y} s. Robô: ${b} s. Essa tu ganhou. Agora faz isso o dia inteiro.`,
  },
};

const empty = ['', '', '', ''];
const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

export function RobotRace({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(t.start);
  const [mode, setMode] = useState<'human' | 'ready' | 'bot' | 'done'>('human');
  const [active, setActive] = useState(-1);
  const started = useRef<number | null>(null);
  const yours = useRef<number | null>(null);
  const run = useRef(0);

  useEffect(
    () => () => {
      run.current = -1;
    },
    [],
  );

  const seconds = (ms: number) => (ms / 1000).toFixed(1).replace('.', locale === 'pt' ? ',' : '.');

  function type(i: number, value: string, at: number) {
    if (started.current === null) {
      started.current = at;
      setStatus(t.typing);
    }
    setForm((f) => f.map((v, k) => (k === i ? value : v)));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (mode !== 'human') return;
    const bad = t.values.findIndex((v, i) => clean(v) !== clean(form[i]));
    if (bad >= 0) return setStatus(t.wrong(t.fields[bad]));
    yours.current = e.timeStamp - (started.current ?? e.timeStamp);
    setStatus(t.you(seconds(yours.current)));
    setMode('ready');
  }

  async function bot() {
    const id = ++run.current;
    const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
    const t0 = performance.now();
    setMode('bot');
    setForm(empty);
    setStatus(t.bot);
    for (let i = 0; i < t.values.length; i++) {
      setActive(i);
      for (let n = 1; n <= t.values[i].length; n++) {
        await wait(45);
        if (run.current !== id) return;
        setForm((f) => f.map((v, k) => (k === i ? t.values[i].slice(0, n) : v)));
      }
      if (i === 2) {
        setStatus(t.stuck);
        await wait(1500);
        if (run.current !== id) return;
        setStatus(t.bot);
      }
      await wait(120);
      if (run.current !== id) return;
    }
    setActive(-1);
    const ms = performance.now() - t0;
    const y = yours.current;
    setStatus(y !== null && y < ms ? t.beat(seconds(ms), seconds(y)) : t.done(seconds(ms), y === null ? null : seconds(y)));
    setMode('done');
  }

  function reset() {
    started.current = null;
    yours.current = null;
    setForm(empty);
    setStatus(t.start);
    setMode('human');
  }

  return (
    <div className="race">
      <h4>{t.title}</h4>
      <p>{t.lead}</p>
      <div className="desk">
        <div className="slip">
          <p>{t.slip}</p>
          <dl>
            {t.fields.map((f, i) => (
              <div key={f}>
                <dt>{f}</dt>
                <dd>{t.values[i]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <form className="bank" onSubmit={submit} autoComplete="off">
          <p className="bar">{t.bank}</p>
          {t.fields.map((f, i) => (
            <label key={f} className={active === i ? 'on' : undefined}>
              <span>{f}</span>
              <input
                value={form[i]}
                readOnly={mode !== 'human'}
                onChange={(e) => type(i, e.target.value, e.timeStamp)}
                onPaste={(e) => e.preventDefault()}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
              />
            </label>
          ))}
          <div className="buttons">
            {mode === 'human' && <button type="submit">{t.send}</button>}
            {mode === 'human' && (
              <button type="button" onClick={bot}>
                {t.skip}
              </button>
            )}
            {mode === 'ready' && (
              <button type="button" onClick={bot}>
                {t.run}
              </button>
            )}
            {mode === 'done' && (
              <button type="button" onClick={reset}>
                {t.again}
              </button>
            )}
          </div>
          <p className="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </div>
  );
}
