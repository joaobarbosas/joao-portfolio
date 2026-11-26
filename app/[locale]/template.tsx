'use client';

import { useEffect, useState } from 'react';

let hasNavigated = false;

/**
 * Soft entrance on client-side navigations only. The first load is not
 * animated, so the largest paint is never delayed.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return <div className={animate ? 'page-enter' : undefined}>{children}</div>;
}
