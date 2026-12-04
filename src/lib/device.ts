type Connection = { saveData?: boolean; effectiveType?: string };

/** Motion is an extra. Slow devices, slow networks and people who prefer less motion get the finished page without it. */
export function canPlayMotion() {
  const { connection, deviceMemory, hardwareConcurrency } = navigator as Navigator & {
    connection?: Connection;
    deviceMemory?: number;
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (connection?.saveData || /2g/.test(connection?.effectiveType ?? '')) return false;
  return (deviceMemory ?? 8) > 2 && (hardwareConcurrency ?? 8) > 2;
}
