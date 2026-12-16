'use client';

import { useEffect, useState } from 'react';

/**
 * Dynamic year component — avoids Next.js prerender error with new Date()
 * Uses suppressHydrationWarning since year mismatch is benign and self-correcting on client.
 * Year is initialized to a safe fallback (2025) during prerender, then updated on mount.
 */
export default function DynamicYear() {
  const [year, setYear] = useState(2025);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}