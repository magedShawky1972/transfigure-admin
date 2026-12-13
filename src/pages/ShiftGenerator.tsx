import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarClock, Check, ChevronsUpDown, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePageAccess } from '@/hooks/usePageAccess';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { matchesShiftPosition, missingShiftDates, shiftRangeDates } from '@/lib/shiftRangeGeneration';

interface ShiftOption {
  id: string;
  shift_name: string;
  shift_start_time: string;
  shift_end_time: string;
  shift_job_positions: { job_position_id: string }[];
}
interface UserOption { user_id: string; user_name: string; job_position_id: string | null }

function Picker({ id, label, value, options, onChange, disabled, searchLabel, emptyLabel }: {
  id: string; label: string; value: string; options: { id: string; label: string }[];
  onChange: (value: string) => void; disabled: boolean; searchLabel: string; emptyLabel: string;
}) {
  const [open, setOpen] = useState(false);
  return <div className="space-y-2">
    <Label htmlFor={id}>{label}</Label>
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild><Button id={id} type="button" role="combobox" aria-expanded={open} disabled={disabled} variant="outline" className="w-full justify-between cursor-pointer">
        <span className="truncate">{options.find(option => option.id === value)?.label || label}</span>
        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
      </Button></PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command><CommandInput aria-label={searchLabel} placeholder={searchLabel} />
          <CommandList><CommandEmpty>{emptyLabel}</CommandEmpty>
            {options.map(option => <CommandItem key={option.id} value={option.label} className="cursor-pointer" onSelect={() => { onChange(option.id); setOpen(false); }}>
              <Check className={`mr-2 h-4 w-4 ${value === option.id ? 'opacity-100' : 'opacity-0'}`} />{option.label}
            </CommandItem>)}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  </div>;
}

export default function ShiftGenerator() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const tt = (en: string, ar: string) => isAr ? ar : en;
  const navigate = useNavigate();
  const { hasAccess, isLoading, userId } = usePageAccess('/shift-generator');
  const [params, setParams] = useSearchParams();
  const shiftId = params.get('shift') || '';
  const employeeId = params.get('employee') || '';
  const from = params.get('from') || '';
  const to = params.get('to') || '';
  const queryClient = useQueryClient();
  const [result, setResult] = useState<{ created: number; skipped: number } | null>(null);
  const change = (values: Record<string, string>) => {
    setResult(null);
    setParams(previous => {
      const next = new URLSearchParams(previous);
      Object.entries(values).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
      return next;
    });
  };

  const optionsQuery = useQuery({
    queryKey: ['shift-generator-options', userId], enabled: hasAccess === true && !!userId,
    queryFn: async () => {
      const shifts: ShiftOption[] = [];
      const users: UserOption[] = [];
      for (let offset = 0; ; offset += 500) {
        const { data, error } = await supabase.from('shifts').select('id, shift_name, shift_start_time, shift_end_time, shift_job_positions(job_position_id)').eq('is_active', true).order('shift_order').order('id').range(offset, offset + 499);
        if (error) throw error;
        shifts.push(...data);
        if (data.length < 500) break;
      }
      for (let offset = 0; ; offset += 500) {
        const { data, error } = await supabase.from('profiles').select('user_id, user_name, job_position_id').eq('is_active', true).order('user_name').order('user_id').range(offset, offset + 499);
        if (error) throw error;
        users.push(...data);
        if (data.length < 500) break;
      }
      const { data: roles, error } = await supabase.from('user_roles').select('role').eq('user_id', userId!);
      if (error) throw error;
      return { shifts, users, canGenerate: roles.some(role => role.role === 'admin') };
    },
  });
  const selectedShift = optionsQuery.data?.shifts.find(shift => shift.id === shiftId);
  const eligibleUsers = (optionsQuery.data?.users || []).filter(user => selectedShift && matchesShiftPosition(user.job_position_id, selectedShift.shift_job_positions.map(position => position.job_position_id)));
  let dayCount = 0;
  try { if (from && to) dayCount = shiftRangeDates(from, to).length; } catch { /* Submission shows the validation error. */ }

  const generate = useMutation({
    mutationFn: async () => {
      if (!selectedShift || !eligibleUsers.some(user => user.user_id === employeeId)) throw new Error(tt('Please select a shift and an eligible employee.', 'يرجى اختيار وردية وموظف مؤهل.'));
      const dates = shiftRangeDates(from, to);
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error(tt('Please sign in again.', 'يرجى تسجيل الدخول مجدداً.'));
      const existing: string[] = [];
      for (let offset = 0; ; offset += 500) {
        const { data, error } = await supabase.from('shift_assignments').select('id, assignment_date').eq('shift_id', shiftId).eq('user_id', employeeId).gte('assignment_date', from).lte('assignment_date', to).order('assignment_date').order('id').range(offset, offset + 499);
        if (error) throw error;
        existing.push(...data.map(row => row.assignment_date));
        if (data.length < 500) break;
      }
      const missing = missingShiftDates(dates, existing);
      if (missing.length) {
        const { data, error } = await supabase.from('shift_assignments').insert(missing.map(date => ({ shift_id: shiftId, user_id: employeeId, assignment_date: date, created_by: user.id }))).select('id');
        if (error) throw error;
        if (data.length !== missing.length) throw new Error(tt('Not all assignments were saved. Please check the calendar before trying again.', 'لم يتم حفظ جميع الإسنادات. يرجى التحقق من التقويم قبل إعادة المحاولة.'));
      }
      return { created: missing.length, skipped: dates.length - missing.length };
    },
    onSuccess: async data => {
      setResult(data);
      await Promise.all([queryClient.invalidateQueries({ queryKey: ['shift-assignments'] }), queryClient.invalidateQueries({ queryKey: ['my-shift-assignments'] })]);
      toast({ title: tt('Shifts generated', 'تم إنشاء الورديات'), description: tt(`${data.created} assignments created; ${data.skipped} already existed and were left unchanged.`, `تم إنشاء ${data.created} إسناد؛ ${data.skipped} موجود مسبقاً دون تغيير.`) });
    },
    onError: (error: Error) => toast({ title: tt('Generation failed', 'فشل إنشاء الورديات'), description: error.message, variant: 'destructive' }),
  });

  if (isLoading) return <div className="p-6">{tt('Loading...', 'جاري التحميل...')}</div>;
  if (hasAccess !== true) return <div className="p-6">{tt('You do not have permission to access this page.', 'ليس لديك صلاحية للوصول إلى هذه الصفحة.')}</div>;
  const busy = generate.isPending;
  return <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto" dir={isAr ? 'rtl' : 'ltr'}>
    <div className="flex items-center gap-3"><CalendarClock className="h-7 w-7 text-primary" /><div>
      <h1 className="text-2xl font-semibold">{tt('Shift Generator', 'مولّد الشيفتات')}</h1>
      <p className="text-sm text-muted-foreground">{tt('Assign one shift to an employee for every day in a date range.', 'إسناد وردية لموظف لكل يوم خلال نطاق تاريخ.')}</p>
    </div></div>
    <Card><CardHeader><CardTitle>{tt('Generate Shift Assignments', 'إنشاء إسنادات الورديات')}</CardTitle>
      <CardDescription>{tt('Both From and To dates are included. Existing assignments are not replaced.', 'يشمل تاريخي البداية والنهاية. لا يتم استبدال الإسنادات الموجودة.')}</CardDescription>
    </CardHeader><CardContent>
      {optionsQuery.isPending ? <p>{tt('Loading shifts and employees...', 'جاري تحميل الورديات والموظفين...')}</p> : optionsQuery.isError ? <div role="alert"><p>{optionsQuery.error.message}</p><Button onClick={() => optionsQuery.refetch()}>{tt('Retry', 'إعادة المحاولة')}</Button></div> :
      <form className="space-y-5" onSubmit={event => { event.preventDefault(); if (!busy && optionsQuery.data?.canGenerate) generate.mutate(); }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Picker id="generator-shift" label={tt('Shift Name', 'اسم الوردية')} value={shiftId} options={(optionsQuery.data?.shifts || []).map(shift => ({ id: shift.id, label: `${shift.shift_name.trim()} (${shift.shift_start_time.slice(0, 5)} – ${shift.shift_end_time.slice(0, 5)})` }))} onChange={value => change({ shift: value, employee: '' })} disabled={busy} searchLabel={tt('Search shifts', 'بحث الورديات')} emptyLabel={tt('No active shifts found.', 'لا توجد ورديات نشطة.')} />
          <Picker id="generator-employee" label={tt('Employee', 'الموظف')} value={employeeId} options={eligibleUsers.map(user => ({ id: user.user_id, label: user.user_name }))} onChange={value => change({ employee: value })} disabled={!selectedShift || busy} searchLabel={tt('Search employees', 'بحث الموظفين')} emptyLabel={tt('No employees found for this shift positions.', 'لم يتم العثور على موظفين لمناصب هذه الوردية.')} />
          <div className="space-y-2"><Label htmlFor="generator-from">{tt('From Date', 'من تاريخ')}</Label><Input id="generator-from" type="date" required value={from} disabled={busy} onChange={event => change({ from: event.target.value })} /></div>
          <div className="space-y-2"><Label htmlFor="generator-to">{tt('To Date', 'إلى تاريخ')}</Label><Input id="generator-to" type="date" required value={to} disabled={busy} onChange={event => change({ to: event.target.value })} /></div>
        </div>
        {dayCount > 0 && <p className="text-sm text-muted-foreground">{tt(`${dayCount} days selected — including weekends.`, `تم اختيار ${dayCount} يوم — بما في ذلك نهاية الأسبوع.`)}</p>}
        {!optionsQuery.data?.canGenerate && <p role="alert">{tt('Only administrators can generate saved shift assignments.', 'يمكن للمسؤولين فقط إنشاء إسنادات الورديات المحفوظة.')}</p>}
        <Button type="submit" disabled={busy || !shiftId || !employeeId || !optionsQuery.data?.canGenerate}>{busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{busy ? tt('Generating...', 'جاري الإنشاء...') : tt('Generate', 'إنشاء')}</Button>
        {result && <div role="status" className="rounded-lg border bg-muted/40 p-4 space-y-2"><p>{tt(`${result.created} assignments created. ${result.skipped} existing assignments skipped.`, `تم إنشاء ${result.created} إسناد. تم تخطي ${result.skipped} إسناد موجود.`)}</p><Button type="button" variant="outline" onClick={() => navigate('/shift-calendar')}>{tt('View Shift Calendar', 'عرض تقويم الورديات')}</Button></div>}
      </form>}
    </CardContent></Card>
  </div>;
}
