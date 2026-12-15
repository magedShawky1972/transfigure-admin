export interface ShiftZone {
  id: string;
  zone_name: string;
  type: string | null;
}

// Shared zones are immutable here: changing one shift must not reclassify others.
export async function resolveShiftZone(
  selected: ShiftZone,
  requestedType: string,
  find: (name: string) => Promise<ShiftZone | undefined>,
  create: (name: string, type: string) => Promise<ShiftZone>,
): Promise<string> {
  if (!['sales', 'support'].includes(requestedType)) throw new Error('Select Sales or Support.');
  if (selected.type === requestedType) return selected.id;
  const baseName = selected.zone_name.replace(/ \((Sales|Support)\)$/, '');
  const name = `${baseName} (${requestedType === 'sales' ? 'Sales' : 'Support'})`;
  const existing = await find(name);
  if (existing) {
    if (existing.type !== requestedType) throw new Error('This shift zone has a different type. Select another zone.');
    return existing.id;
  }
  return (await create(name, requestedType)).id;
}