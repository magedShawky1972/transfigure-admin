import { addDays, format, isValid, parseISO } from 'date-fns';

export function shiftRangeDates(from: string, to: string): string[] {
  const start = parseISO(from);
  const end = parseISO(to);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || !isValid(start) || !isValid(end)) {
    throw new Error('Please select valid From and To dates.');
  }
  if (start > end) throw new Error('To date must be on or after From date.');
  const dates: string[] = [];
  for (let date = start; date <= end; date = addDays(date, 1)) dates.push(format(date, 'yyyy-MM-dd'));
  return dates;
}

export function missingShiftDates(dates: string[], existingDates: string[]): string[] {
  const existing = new Set(existingDates);
  return dates.filter(date => !existing.has(date));
}

export function matchesShiftPosition(positionId: string | null, shiftPositions: string[]): boolean {
  return shiftPositions.length === 0 || (!!positionId && shiftPositions.includes(positionId));
}
