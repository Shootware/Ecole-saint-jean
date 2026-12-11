'use client';

import { useEffect, useState } from 'react';

/**
 * Dynamic year component — avoids Next.js prerender error with new Date()
 * Renders build year initially, then updates to current year on client.
 */
export default function DynamicYear() {
  const [year, setYear] = useState(2025);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span>{year}</span>;
}