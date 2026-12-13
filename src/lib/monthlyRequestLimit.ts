export const MONTHLY_DELAY_EARLY_LEAVE_LIMIT = 2;

export const MONTHLY_REQUEST_LIMIT_MESSAGE =
  'This request exceeds the monthly limit. Only 2 combined Delay and Early Leave requests are allowed per employee per calendar month. Pending and approved requests count; rejected and cancelled requests do not.';

export function isMonthlyLimitedRequest(type: string): boolean {
  return type === 'delay' || type === 'early_leave';
}

export function hasMonthlyRequestAllowance(usedCount: number): boolean {
  return usedCount < MONTHLY_DELAY_EARLY_LEAVE_LIMIT;
}

/** Date-only boundaries avoid browser timezone changes and include the entire selected month. */
export function monthlyRequestBounds(date: string) {
  const [year, month] = date.split('-').map(Number);
  return {
    start: `${year}-${String(month).padStart(2, '0')}-01`,
    end: `${month === 12 ? year + 1 : year}-${String(month === 12 ? 1 : month + 1).padStart(2, '0')}-01`,
  };
}