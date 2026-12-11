/** «5 activas · 2 desactivadas»: from the lists the screen already loaded (ZIG-51). */
export function teamCountsLabel(active: number, deactivated: number): string {
  const activas = `${active} ${active === 1 ? 'activa' : 'activas'}`;
  if (deactivated === 0) return activas;
  return `${activas} · ${deactivated} ${deactivated === 1 ? 'desactivada' : 'desactivadas'}`;
}
