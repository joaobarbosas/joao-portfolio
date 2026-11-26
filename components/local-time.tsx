'use client';

import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import type { Locale } from '@/lib/i18n';

/** Current time where João works — useful context for remote hiring across time zones. */
export function LocalTime({ locale }: { locale: Locale }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  const text = now
    ? new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: site.timeZone,
      }).format(now)
    : '--:--';

  return (
    <time dateTime={now?.toISOString()} className="tabular-nums" suppressHydrationWarning>
      {text}
    </time>
  );
}
