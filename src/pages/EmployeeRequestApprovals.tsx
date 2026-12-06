import { vacationWork } from '../../supabase/functions/_shared/vacationAttendance';
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getHRChainForPayrollCountry } from "@/lib/hrRouting";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RequestApprovalHistory } from "@/components/RequestApprovalHistory";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import {
  Check,
  X,
  Loader2,
  Thermometer,
  Palmtree,
  Clock,
  DollarSign,
  FileText,
  Eye,
  Filter,
  AlertTriangle,
  Calendar,
  User,
  Building,
  MessageSquare,
  ArrowRightLeft,
  Trash2,
  ChevronsUpDown,
  CalendarIcon,
  Home,
  Paperclip,
} from "lucide-react";
import { VacationRequestPrintButton } from "@/components/VacationRequestPrintButton";
import { format } from "date-fns";

const REQUEST_TYPE_INFO: Record<string, { icon: any; labelAr: string; labelEn: string; color: string }> = {
  sick_leave: { icon: Thermometer, labelAr: 'إجازة مرضية', labelEn: 'Sick Leave', color: 'bg-red-100 text-red-800' },
  vacation: { icon: Palmtree, labelAr: 'طلب إجازة', labelEn: 'Vacation', color: 'bg-green-100 text-green-800' },
  delay: { icon: Clock, labelAr: 'طلب تأخير', labelEn: 'Delay Request', color: 'bg-yellow-100 text-yellow-800' },
  early_leave: { icon: Clock, labelAr: 'طلب انصراف مبكر', labelEn: 'Early Leave', color: 'bg-orange-100 text-orange-800' },
  expense_refund: { icon: DollarSign, labelAr: 'استرداد مصروفات', labelEn: 'Expense Refund', color: 'bg-blue-100 text-blue-800' },
  experience_certificate: { icon: FileText, labelAr: 'شهادة خبرة', labelEn: 'Experience Certificate', color: 'bg-purple-100 text-purple-800' },
  penalty_deduction: { icon: AlertTriangle, labelAr: 'خصم جزائي', labelEn: 'Penalty Deduction', color: 'bg-rose-100 text-rose-800' },
  work_from_home: { icon: Home, labelAr: 'العمل من المنزل', labelEn: 'Work From Home', color: 'bg-indigo-100 text-indigo-800' },
  other: { icon: MessageSquare, labelAr: 'طلب آخر', labelEn: 'Other Request', color: 'bg-teal-100 text-teal-800' },
};

const EmployeeRequestApprovals = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<any[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [actionComment, setActionComment] = useState('');
  const [processing, setProcessing] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('pending');
  const [filterEmployeeId, setFilterEmployeeId] = useState<string>('all');
  const [filterFromDate, setFilterFromDate] = useState<Date | undefined>(undefined);
  const [filterToDate, setFilterToDate] = useState<Date | undefined>(undefined);
  const [employeePickerOpen, setEmployeePickerOpen] = useState(false);
  const [isHRManager, setIsHRManager] = useState(false);
  const [hrManagerLevel, setHrManagerLevel] = useState<number | null>(null);
  const [hrManagerRegion, setHrManagerRegion] = useState<string | null>(null);
  const [hrAllowedEmployeeIds, setHrAllowedEmployeeIds] = useState<string[] | null>(null);
  const [userAdminDepts, setUserAdminDepts] = useState<string[]>([]);
  const [userAdminLevel, setUserAdminLevel] = useState<Map<string, number>>(new Map());
  const [pendingApprovers, setPendingApprovers] = useState<Map<string, string>>(new Map());
  const [reassignDialogOpen, setReassignDialogOpen] = useState(false);
  const [reassignRequest, setReassignRequest] = useState<any>(null);
  const [reassignOptions, setReassignOptions] = useState<Array<{ user_id: string; admin_order: number; label: string }>>([]);
  const [selectedReassignUserId, setSelectedReassignUserId] = useState('');
  const [reassigning, setReassigning] = useState(false);

  useEffect(() => {
    // Listen for auth state changes to ensure session is ready before fetching permissions
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        fetchUserPermissions(session.user.id);
      } else if (event === 'SIGNED_OUT') {
        setLoading(false);
      }
    });
    // Also try immediately in case session is already available
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) fetchUserPermissions(user.id);
      else setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => { if (userAdminDepts.length > 0 || isHRManager) fetchRequests(); }, [userAdminDepts, isHRManager, hrAllowedEmployeeIds, hrManagerRegion, filterType, filterStatus]);

  const fetchUserPermissions = async (userId: string) => {
    try {
      const [{ data: hrData }, { data: adminData }] = await Promise.all([
        supabase.from('hr_managers').select('id, admin_order, region').eq('user_id', userId).eq('is_active', true).maybeSingle(),
        supabase.from('department_admins').select('department_id, admin_order').eq('user_id', userId).or('approve_employee_request.eq.true,is_department_manager.eq.true'),
      ]);

      if (hrData) {
        setIsHRManager(true);
        setHrManagerLevel(hrData.admin_order);
        setHrManagerRegion((hrData as any).region ?? null);

        // Apply Business Unit restriction
        const { data: links } = await supabase
          .from('hr_manager_business_units')
          .select('business_unit_id')
          .eq('hr_manager_id', hrData.id);

        if (links && links.length > 0) {
          const unitIds = links.map((l: any) => l.business_unit_id);
          const { data: emps } = await supabase
            .from('employees')
            .select('id')
            .in('working_business_unit_id', unitIds);
          setHrAllowedEmployeeIds((emps || []).map((e: any) => e.id));
        } else {
          setHrAllowedEmployeeIds(null);
        }
      }

      if (adminData && adminData.length > 0) {
        setUserAdminDepts(adminData.map(a => a.department_id));
        const levelMap = new Map<string, number>();
        adminData.forEach(a => levelMap.set(a.department_id, a.admin_order));
        setUserAdminLevel(levelMap);
      }
    } catch (error) { console.error(error); } finally { setLoading(false); }
  };

  const fetchRequests = async () => {
    try {
      let query = supabase.from('employee_requests').select(`
        *,
        employees:employee_id(first_name, first_name_ar, last_name, last_name_ar, payroll_country),
        departments:department_id(department_name, department_name_ar)
      `).order('created_at', { ascending: false });
      
      if (filterStatus === 'pending') query = query.in('status', ['pending', 'manager_approved', 'hr_pending']);
      else if (filterStatus !== 'all') query = query.eq('status', filterStatus);
      if (filterType !== 'all') query = query.eq('request_type', filterType);

      // Restrict to employees in the HR Manager's assigned Business Units
      if (isHRManager && hrAllowedEmployeeIds !== null) {
        if (hrAllowedEmployeeIds.length === 0) {
          setRequests([]);
          return;
        }
        query = query.in('employee_id', hrAllowedEmployeeIds);
      }


      const { data } = await query;
      if (data) {
        // Region-scoped HR managers only see requests from employees in their payroll country
        const regionFiltered = (isHRManager && hrManagerRegion)
          ? data.filter((r: any) => r.employees?.payroll_country === hrManagerRegion)
          : data;
        const requestsWithDurations = await attachDelayDurations(regionFiltered);
        setRequests(requestsWithDurations);
        await fetchPendingApprovers(requestsWithDurations);
      }
    } catch (error) { console.error(error); }
  };

  const attachDelayDurations = async (requestList: any[]) => {
    const needsFallback = requestList.filter((request: any) =>
      (request.request_type === 'delay' || request.request_type === 'early_leave') &&
      request.delay_date &&
      !request.delay_minutes
    );

    if (needsFallback.length === 0) return requestList;

    const employeeIds = [...new Set(needsFallback.map((request: any) => request.employee_id).filter(Boolean))];
    const dates = [...new Set(needsFallback.map((request: any) => request.delay_date).filter(Boolean))];
    if (employeeIds.length === 0 || dates.length === 0) return requestList;

    const { data: timesheetRows } = await supabase
      .from('timesheets')
      .select('employee_id, work_date, late_minutes, early_leave_minutes')
      .in('employee_id', employeeIds)
      .in('work_date', dates);

    const timesheetMap = new Map(
      (timesheetRows || []).map((row: any) => [`${row.employee_id}|${row.work_date}`, row])
    );

    return requestList.map((request: any) => {
      if (request.delay_minutes || !request.delay_date || !request.employee_id) return request;
      const timesheet = timesheetMap.get(`${request.employee_id}|${request.delay_date}`) as any;
      const fallbackMinutes = request.request_type === 'early_leave'
        ? timesheet?.early_leave_minutes
        : timesheet?.late_minutes;
      return { ...request, _display_delay_minutes: fallbackMinutes ?? null };
    });
  };

  const handleDeleteRequest = async (requestId: string) => {
    if (!confirm(language === 'ar' ? 'هل أنت متأكد من حذف هذا الطلب؟' : 'Are you sure you want to delete this request?')) return;
    try {
      const { error } = await supabase
        .from('employee_requests')
        .delete()
        .eq('id', requestId)
        .in('status', ['pending', 'manager_approved', 'hr_pending']);
      if (error) throw error;
      setRequests(prev => prev.filter(r => r.id !== requestId));
      toast({ title: language === 'ar' ? 'تم الحذف' : 'Deleted', description: language === 'ar' ? 'تم حذف الطلب بنجاح' : 'Request deleted successfully' });
    } catch (error: any) {
      toast({ title: language === 'ar' ? 'خطأ' : 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const fetchPendingApprovers = async (requestsList: any[]) => {
    const approverMap = new Map<string, string>();
    
    for (const req of requestsList) {
      if (['approved', 'rejected', 'cancelled'].includes(req.status)) continue;
      
      if (req.current_phase === 'manager') {
        const { data: admins } = await supabase
          .from('department_admins')
          .select('user_id')
          .eq('department_id', req.department_id)
          .or('approve_employee_request.eq.true,is_department_manager.eq.true')
          .eq('admin_order', req.current_approval_level);
        
        if (admins && admins.length > 0) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('email')
            .eq('user_id', admins[0].user_id)
            .single();
          approverMap.set(req.id, profile?.email || 'Unknown');
        } else {
          approverMap.set(req.id, language === 'ar' ? 'لا يوجد معتمد مُعيَّن' : 'No approver assigned');
        }
      } else if (req.current_phase === 'hr') {
        const hrChain = await getHRChainForPayrollCountry(req.employees?.payroll_country);
        const current = hrChain.find((m) => m.admin_order === req.current_approval_level) || hrChain[0];

        if (current) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('email')
            .eq('user_id', current.user_id)
            .single();
          approverMap.set(req.id, profile?.email || 'HR Manager');
        } else {
          approverMap.set(req.id, language === 'ar' ? 'لا يوجد مدير HR مُعيَّن' : 'No HR Manager assigned');
        }
      }
    }
    
    setPendingApprovers(approverMap);
  };

  const addEmployeeWfhDays = async (request: any) => {
    try {
      if (!request.employee_id || !request.start_date) return;
      const start = new Date(request.start_date);
      const end = new Date(request.end_date || request.start_date);
      const rows: any[] = [];
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        rows.push({
          employee_id: request.employee_id,
          wfh_date: d.toISOString().split('T')[0],
          description: request.request_number
            ? `WFH Request ${request.request_number}`
            : 'Approved WFH Request',
        });
      }
      if (rows.length === 0) return;
      const { error } = await supabase
        .from('employee_wfh_days')
        .upsert(rows, { onConflict: 'employee_id,wfh_date' });
      if (error) console.error('Error adding employee WFH days:', error);
    } catch (err) {
      console.error('Error in addEmployeeWfhDays:', err);
    }
  };

  const updateTimesheetsForLeave = async (request: any) => {

    try {
      const start = new Date(request.start_date);
      const end = new Date(request.end_date);
      const dates: string[] = [];
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        dates.push(d.toISOString().split('T')[0]);
      }

      if (dates.length === 0) return;

      const isWfh = request.request_type === 'work_from_home';

      // Look up vacation type name for the note
      let leaveLabel = request.request_type === 'sick_leave'
        ? 'Sick Leave'
        : (isWfh ? (language === 'ar' ? 'العمل من المنزل' : 'Work From Home') : 'Vacation');
      if (request.vacation_code_id && !isWfh) {
        const { data: vacType } = await supabase
          .from('vacation_codes')
          .select('name_en, name_ar')
          .eq('id', request.vacation_code_id)
          .maybeSingle();
        if (vacType) {
          leaveLabel = language === 'ar' ? (vacType.name_ar || vacType.name_en) : vacType.name_en;
        }
      }

      // Upsert timesheet records for these dates (insert if missing, update if exists)
      const { data: existingRows, error: existingError } = await supabase.from('timesheets')
        .select('work_date, actual_start, actual_end, changed_start, changed_end, break_duration_minutes')
        .eq('employee_id', request.employee_id).in('work_date', dates);
      if (existingError) throw existingError;
      const vacationByDate = new Map((existingRows || []).map(row => [row.work_date, row]));
      const upsertPayloads = dates.map(date => ({
        employee_id: request.employee_id,
        work_date: date,
        is_absent: false,
        status: (isWfh ? 'wfh' : 'vacation') as any,
        notes: leaveLabel,
        late_minutes: 0,
        deduction_rule_id: null,
        deduction_amount: 0,
        ...(isWfh ? {} : vacationWork(
          vacationByDate.get(date)?.changed_start || vacationByDate.get(date)?.actual_start || null,
          vacationByDate.get(date)?.changed_end || vacationByDate.get(date)?.actual_end || null,
          vacationByDate.get(date)?.break_duration_minutes || 0,
        )),
      }));

      const { error } = await supabase
        .from('timesheets')
        .upsert(upsertPayloads, {
          onConflict: 'employee_id,work_date',
        });

      if (error) {
        console.error('Error updating timesheets for leave:', error);
      }
    } catch (err) {
      console.error('Error in updateTimesheetsForLeave:', err);
    }
  };

  const updateTimesheetsForDelayOrEarlyLeave = async (request: any) => {
    try {
      if (!request.delay_date || !request.employee_id) return;

      const isDelay = request.request_type === 'delay';
      const noteText = isDelay 
        ? (language === 'ar' ? 'تأخير معتمد' : 'Approved Delay') 
        : (language === 'ar' ? 'خروج مبكر معتمد' : 'Approved Early Leave');

      // Update timesheets table - clear late/early minutes and deductions
      const timesheetUpdate: any = {
        deduction_amount: 0,
        deduction_rule_id: null,
      };
      if (isDelay) {
        timesheetUpdate.late_minutes = 0;
      } else {
        timesheetUpdate.early_leave_minutes = 0;
      }

      await supabase
        .from('timesheets')
        .update(timesheetUpdate)
        .eq('employee_id', request.employee_id)
        .eq('work_date', request.delay_date);

      // Update saved_attendance table - need employee_code (zk_employee_code)
      const { data: emp } = await supabase
        .from('employees')
        .select('zk_employee_code')
        .eq('id', request.employee_id)
        .maybeSingle();

      if (emp?.zk_employee_code) {
        await supabase
          .from('saved_attendance')
          .update({
            deduction_amount: 0,
            deduction_rule_id: null,
            notes: noteText,
          })
          .eq('employee_code', emp.zk_employee_code)
          .eq('attendance_date', request.delay_date);
      }
    } catch (err) {
      console.error('Error updating timesheets for delay/early leave:', err);
    }
  };

  const handleAction = async () => {
    if (!selectedRequest || !actionType) return;
    setProcessing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      if (actionType === 'reject') {
        await supabase.from('employee_requests').update({ 
          status: 'rejected', 
          rejected_at: new Date().toISOString(), 
          rejected_by: user.id, 
          rejection_reason: actionComment 
        }).eq('id', selectedRequest.id);
      } else {
        const updateData: any = {};
        if (actionComment) {
          updateData.approval_comments = selectedRequest.approval_comments 
            ? `${selectedRequest.approval_comments}\n---\n${actionComment}` 
            : actionComment;
            }

        if (selectedRequest.current_phase === 'manager') {
          const { data: nextAdmin } = await supabase.from('department_admins').select('admin_order').eq('department_id', selectedRequest.department_id).or('approve_employee_request.eq.true,is_department_manager.eq.true').gt('admin_order', selectedRequest.current_approval_level).order('admin_order').limit(1);
          if (nextAdmin && nextAdmin.length > 0) {
            await supabase.from('employee_requests').update({ 
              ...updateData,
              current_approval_level: nextAdmin[0].admin_order, 
              manager_approved_at: new Date().toISOString(), 
              manager_approved_by: user.id 
            }).eq('id', selectedRequest.id);
          } else {
            // Move to HR phase: first HR level in the employee's region chain
            const hrChain = await getHRChainForPayrollCountry(selectedRequest.employees?.payroll_country);
            await supabase.from('employee_requests').update({ 
              ...updateData,
              status: 'manager_approved', 
              current_phase: 'hr', 
              current_approval_level: hrChain[0]?.admin_order ?? 0, 
              manager_approved_at: new Date().toISOString(), 
              manager_approved_by: user.id 
            }).eq('id', selectedRequest.id);
          }
        } else {
          // Next HR level within the employee's region chain only
          const hrChain = await getHRChainForPayrollCountry(selectedRequest.employees?.payroll_country);
          const nextHR = hrChain.find((m) => m.admin_order > selectedRequest.current_approval_level);
          if (nextHR) {
            await supabase.from('employee_requests').update({ 
              ...updateData,
              current_approval_level: nextHR.admin_order, 
              hr_approved_at: new Date().toISOString(), 
              hr_approved_by: user.id 
            }).eq('id', selectedRequest.id);
          } else {
            await supabase.from('employee_requests').update({ 
              ...updateData,
              status: 'approved', 
              hr_approved_at: new Date().toISOString(), 
              hr_approved_by: user.id 
            }).eq('id', selectedRequest.id);

            // Auto-update timesheets for sick leave / vacation approvals
            if (
              (selectedRequest.request_type === 'sick_leave' || selectedRequest.request_type === 'vacation' || selectedRequest.request_type === 'work_from_home') &&
              selectedRequest.start_date && selectedRequest.end_date
            ) {
              await updateTimesheetsForLeave(selectedRequest);

              // Add approved WFH days to the employee WFH calendar
              if (selectedRequest.request_type === 'work_from_home') {
                await addEmployeeWfhDays(selectedRequest);
              }



              // Deduct from employee_vacation_types balance
              if (selectedRequest.vacation_code_id && selectedRequest.employee_id) {
                const totalDays = selectedRequest.total_days || 1;
                const currentYear = new Date().getFullYear();
                const { data: vacType } = await supabase
                  .from('employee_vacation_types')
                  .select('id, used_days')
                  .eq('employee_id', selectedRequest.employee_id)
                  .eq('vacation_code_id', selectedRequest.vacation_code_id)
                  .eq('year', currentYear)
                  .maybeSingle();
                if (vacType) {
                  await supabase
                    .from('employee_vacation_types')
                    .update({ used_days: (vacType.used_days || 0) + totalDays })
                    .eq('id', vacType.id);
                }
              }
            }

            // Auto-update timesheets & saved_attendance for delay / early_leave approvals
            if (
              (selectedRequest.request_type === 'delay' || selectedRequest.request_type === 'early_leave') &&
              selectedRequest.delay_date
            ) {
              await updateTimesheetsForDelayOrEarlyLeave(selectedRequest);
            }
          }
        }
      }
      toast({ title: language === 'ar' ? 'تم' : 'Done' });
      closeActionDialog();
      fetchRequests();
    } catch (error: any) { 
      toast({ title: language === 'ar' ? 'خطأ' : 'Error', description: error.message, variant: 'destructive' }); 
    } finally { 
      setProcessing(false); 
    }
  };

  const openActionDialog = (request: any, type: 'approve' | 'reject') => {
    setSelectedRequest(request);
    setActionType(type);
    setActionComment('');
    setActionDialogOpen(true);
  };

  const closeActionDialog = () => {
    setActionDialogOpen(false);
    setSelectedRequest(null);
    setActionType(null);
    setActionComment('');
  };

  const openViewDialog = (request: any) => {
    setSelectedRequest(request);
    setViewDialogOpen(true);
  };

  const closeViewDialog = () => {
    setViewDialogOpen(false);
    setSelectedRequest(null);
  };

  const openReassignDialog = async (request: any) => {
    try {
      setReassignRequest(request);
      setSelectedReassignUserId('');
      setReassignOptions([]);

      // HR approvers are limited to the employee's region chain
      const hrChain = request.current_phase === 'manager'
        ? null
        : await getHRChainForPayrollCountry(request.employees?.payroll_country);

      const approversResponse = request.current_phase === 'manager'
        ? await supabase
            .from('department_admins')
            .select('user_id, admin_order')
            .eq('department_id', request.department_id)
            .or('approve_employee_request.eq.true,is_department_manager.eq.true')
            .order('admin_order')
        : { data: hrChain };


      const approvers = approversResponse.data || [];
      if (approvers.length === 0) {
        toast({
          title: language === 'ar' ? 'خطأ' : 'Error',
          description: language === 'ar' ? 'لا يوجد معتمدون متاحون' : 'No available approvers',
          variant: 'destructive',
        });
        return;
      }

      const userIds = approvers.map((a: any) => a.user_id);
      const { data: profiles } = await supabase
        .from('profiles')
        .select('user_id, user_name, email')
        .in('user_id', userIds);

      const options = approvers.map((a: any) => {
        const profile = profiles?.find((p: any) => p.user_id === a.user_id);
        return {
          user_id: a.user_id,
          admin_order: a.admin_order,
          label: profile?.user_name
            ? `${profile.user_name} (${profile.email || 'No email'})`
            : (profile?.email || a.user_id),
        };
      });

      setReassignOptions(options);
      const currentOption = options.find((o: any) => o.admin_order === request.current_approval_level);
      setSelectedReassignUserId(currentOption?.user_id || options[0].user_id);
      setReassignDialogOpen(true);
    } catch (error: any) {
      toast({ title: language === 'ar' ? 'خطأ' : 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const closeReassignDialog = () => {
    setReassignDialogOpen(false);
    setReassignRequest(null);
    setReassignOptions([]);
    setSelectedReassignUserId('');
  };

  const handleReassignApprover = async () => {
    if (!reassignRequest || !selectedReassignUserId) return;

    const selectedOption = reassignOptions.find((o) => o.user_id === selectedReassignUserId);
    if (!selectedOption) return;

    setReassigning(true);
    try {
      const { error } = await supabase
        .from('employee_requests')
        .update({ current_approval_level: selectedOption.admin_order })
        .eq('id', reassignRequest.id);

      if (error) throw error;

      toast({
        title: language === 'ar' ? 'تم بنجاح' : 'Success',
        description: language === 'ar' ? 'تم تغيير المعتمد الحالي' : 'Waiting approver updated',
      });

      closeReassignDialog();
      fetchRequests();
    } catch (error: any) {
      toast({ title: language === 'ar' ? 'خطأ' : 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setReassigning(false);
    }
  };

  const canTakeAction = (request: any) => {
    if (['approved', 'rejected', 'cancelled'].includes(request.status)) return false;
    if (request.current_phase === 'hr' && isHRManager && hrManagerLevel === request.current_approval_level) {
      // Region-scoped HR managers act only on employees in their payroll country
      if (hrManagerRegion && request.employees?.payroll_country !== hrManagerRegion) return false;
      return true;
    }
    if (request.current_phase === 'manager' && request.department_id) {
      const userLevel = userAdminLevel.get(request.department_id);
      return userLevel !== undefined && request.current_approval_level === userLevel;
    }
    return false;
  };

  const getEmployeeName = (emp: any) => {
    if (!emp) return '-';
    if (language === 'ar') {
      return `${emp.first_name_ar || emp.first_name || ''} ${emp.last_name_ar || emp.last_name || ''}`.trim() || '-';
    }
    return `${emp.first_name || ''} ${emp.last_name || ''}`.trim() || '-';
  };

  const getDepartmentName = (dept: any) => {
    if (!dept) return '-';
    return language === 'ar' ? (dept.department_name_ar || dept.department_name) : dept.department_name;
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; labelAr: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      pending: { label: 'Pending Manager', labelAr: 'بانتظار المدير', variant: 'secondary' },
      manager_approved: { label: 'Pending HR', labelAr: 'بانتظار HR', variant: 'default' },
      hr_pending: { label: 'Pending HR', labelAr: 'بانتظار HR', variant: 'default' },
      approved: { label: 'Approved', labelAr: 'مقبول', variant: 'default' },
      rejected: { label: 'Rejected', labelAr: 'مرفوض', variant: 'destructive' },
      cancelled: { label: 'Cancelled', labelAr: 'ملغي', variant: 'outline' },
    };
    const config = statusConfig[status] || { label: status, labelAr: status, variant: 'outline' as const };
    return <Badge variant={config.variant}>{language === 'ar' ? config.labelAr : config.label}</Badge>;
  };

  const formatDate = (date: string | null) => {
    if (!date) return '-';
    try {
      return format(new Date(date), 'yyyy-MM-dd');
    } catch {
      return date;
    }
  };

  const getDelayDurationMinutes = (request: any) => {
    const savedMinutes = Number(request?.delay_minutes);
    if (Number.isFinite(savedMinutes) && savedMinutes > 0) return savedMinutes;
    const fallbackMinutes = Number(request?._display_delay_minutes);
    if (Number.isFinite(fallbackMinutes) && fallbackMinutes > 0) return fallbackMinutes;
    return null;
  };

  const formatDurationMinutes = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const rem = minutes % 60;
    if (language === 'ar') {
      if (h > 0 && rem > 0) return `${h} ساعة ${rem} دقيقة (${minutes} دقيقة)`;
      if (h > 0) return `${h} ساعة (${minutes} دقيقة)`;
      return `${rem} دقيقة`;
    }
    if (h > 0 && rem > 0) return `${h}h ${rem}m (${minutes} min)`;
    if (h > 0) return `${h}h (${minutes} min)`;
    return `${rem} min`;
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;

  if (!isHRManager && userAdminDepts.length === 0) {
    return <div className="p-6"><Card><CardContent className="py-12 text-center"><X className="h-12 w-12 mx-auto mb-4 text-muted-foreground" /><p>{language === 'ar' ? 'غير مصرح' : 'Not Authorized'}</p></CardContent></Card></div>;
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{language === 'ar' ? 'اعتماد الطلبات' : 'Request Approvals'}</h1>
        {isHRManager && <Badge className="bg-blue-600">{language === 'ar' ? `مدير HR (المستوى ${hrManagerLevel})` : `HR Manager (Level ${hrManagerLevel})`}</Badge>}
      </div>

      <Card>
        <CardContent className="pt-4 flex gap-4 items-center flex-wrap">
          <Filter className="h-4 w-4" />
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{language === 'ar' ? 'الكل' : 'All'}</SelectItem>
              {Object.keys(REQUEST_TYPE_INFO).map(t => <SelectItem key={t} value={t}>{language === 'ar' ? REQUEST_TYPE_INFO[t].labelAr : REQUEST_TYPE_INFO[t].labelEn}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">{language === 'ar' ? 'قيد الانتظار' : 'Pending'}</SelectItem>
              <SelectItem value="approved">{language === 'ar' ? 'مقبول' : 'Approved'}</SelectItem>
              <SelectItem value="rejected">{language === 'ar' ? 'مرفوض' : 'Rejected'}</SelectItem>
              <SelectItem value="all">{language === 'ar' ? 'الكل' : 'All'}</SelectItem>
            </SelectContent>
          </Select>

          {/* Employee searchable filter */}
          <Popover open={employeePickerOpen} onOpenChange={setEmployeePickerOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" role="combobox" className="w-[220px] justify-between">
                {(() => {
                  if (filterEmployeeId === 'all') return language === 'ar' ? 'كل الموظفين' : 'All Employees';
                  const r = requests.find((x: any) => x.employee_id === filterEmployeeId);
                  return r ? getEmployeeName(r.employees) : (language === 'ar' ? 'موظف' : 'Employee');
                })()}
                <ChevronsUpDown className="h-4 w-4 opacity-50 ml-2" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[260px] p-0" align="start">
              <Command>
                <CommandInput placeholder={language === 'ar' ? 'ابحث عن موظف...' : 'Search employee...'} />
                <CommandList>
                  <CommandEmpty>{language === 'ar' ? 'لا يوجد' : 'No results'}</CommandEmpty>
                  <CommandGroup>
                    <CommandItem value="all" onSelect={() => { setFilterEmployeeId('all'); setEmployeePickerOpen(false); }}>
                      {language === 'ar' ? 'كل الموظفين' : 'All Employees'}
                    </CommandItem>
                    {Array.from(
                      new Map(
                        requests
                          .filter((r: any) => r.employee_id)
                          .map((r: any) => [r.employee_id, { id: r.employee_id, name: getEmployeeName(r.employees) }])
                      ).values()
                    )
                      .sort((a: any, b: any) => a.name.localeCompare(b.name))
                      .map((e: any) => (
                        <CommandItem key={e.id} value={e.name} onSelect={() => { setFilterEmployeeId(e.id); setEmployeePickerOpen(false); }}>
                          {e.name}
                        </CommandItem>
                      ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* From date */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-[160px] justify-start text-left font-normal", !filterFromDate && "text-muted-foreground")}>
                <CalendarIcon className="h-4 w-4 mr-2" />
                {filterFromDate ? format(filterFromDate, 'yyyy-MM-dd') : (language === 'ar' ? 'من تاريخ' : 'From')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent mode="single" selected={filterFromDate} onSelect={setFilterFromDate} className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>

          {/* To date */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-[160px] justify-start text-left font-normal", !filterToDate && "text-muted-foreground")}>
                <CalendarIcon className="h-4 w-4 mr-2" />
                {filterToDate ? format(filterToDate, 'yyyy-MM-dd') : (language === 'ar' ? 'إلى تاريخ' : 'To')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent mode="single" selected={filterToDate} onSelect={setFilterToDate} className="p-3 pointer-events-auto" />
            </PopoverContent>
          </Popover>

          {(filterEmployeeId !== 'all' || filterFromDate || filterToDate) && (
            <Button variant="ghost" size="sm" onClick={() => { setFilterEmployeeId('all'); setFilterFromDate(undefined); setFilterToDate(undefined); }}>
              <X className="h-4 w-4 mr-1" />
              {language === 'ar' ? 'مسح' : 'Clear'}
            </Button>
          )}
        </CardContent>
      </Card>


      <Card>
        <CardHeader><CardTitle>{language === 'ar' ? 'الطلبات' : 'Requests'}</CardTitle></CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px]">
            <div className="min-w-[700px]">
            <Table>
              <TableHeader><TableRow>
                <TableHead>{language === 'ar' ? 'رقم' : '#'}</TableHead>
                <TableHead>{language === 'ar' ? 'الموظف' : 'Employee'}</TableHead>
                <TableHead>{language === 'ar' ? 'النوع' : 'Type'}</TableHead>
                <TableHead>{language === 'ar' ? 'الحالة' : 'Status'}</TableHead>
                <TableHead>{language === 'ar' ? 'بانتظار' : 'Waiting For'}</TableHead>
                <TableHead>{language === 'ar' ? 'إجراء' : 'Action'}</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {(() => {
                  const fromTs = filterFromDate ? new Date(filterFromDate.getFullYear(), filterFromDate.getMonth(), filterFromDate.getDate()).getTime() : null;
                  const toTs = filterToDate ? new Date(filterToDate.getFullYear(), filterToDate.getMonth(), filterToDate.getDate(), 23, 59, 59, 999).getTime() : null;
                  const filtered = requests.filter((r: any) => {
                    if (filterEmployeeId !== 'all' && r.employee_id !== filterEmployeeId) return false;
                    if (fromTs || toTs) {
                      const ts = r.created_at ? new Date(r.created_at).getTime() : null;
                      if (ts === null) return false;
                      if (fromTs && ts < fromTs) return false;
                      if (toTs && ts > toTs) return false;
                    }
                    return true;
                  });
                  if (filtered.length === 0) return <TableRow><TableCell colSpan={6} className="text-center">{language === 'ar' ? 'لا توجد طلبات' : 'No requests'}</TableCell></TableRow>;
                  return filtered.map((r: any) => {
                  const info = REQUEST_TYPE_INFO[r.request_type] || REQUEST_TYPE_INFO.vacation;
                  const Icon = info.icon;
                  const canAct = canTakeAction(r);
                  const employeeName = getEmployeeName(r.employees);
                  const pendingApprover = pendingApprovers.get(r.id);
                  const isStuck = pendingApprover?.includes('No') || pendingApprover?.includes('لا يوجد');
                  
                  return (
                    <TableRow key={r.id} className={canAct ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}>
                      <TableCell className="font-mono text-sm">{r.request_number}</TableCell>
                      <TableCell className="font-medium">{employeeName}</TableCell>
                      <TableCell><Badge className={info.color}><Icon className="h-3 w-3 mr-1" />{language === 'ar' ? info.labelAr : info.labelEn}</Badge></TableCell>
                      <TableCell>{getStatusBadge(r.status)}</TableCell>
                      <TableCell>
                        {['approved', 'rejected', 'cancelled'].includes(r.status) ? (
                          <span className="text-muted-foreground">-</span>
                        ) : (
                          <div className="flex items-center gap-1">
                            {isStuck && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                            <span className={isStuck ? 'text-orange-600 font-medium' : 'text-sm'}>
                              {pendingApprover || '-'}
                            </span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openViewDialog(r)} title={language === 'ar' ? 'عرض التفاصيل' : 'View Details'}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {(r.request_type === 'vacation' || r.request_type === 'sick_leave' || r.request_type === 'delay' || r.request_type === 'early_leave') && (
                            <VacationRequestPrintButton
                              requestId={r.id}
                              source="employee_requests"
                              language={language}
                              size="icon"
                              variant="ghost"
                            />
                          )}
                          {!['approved', 'rejected', 'cancelled'].includes(r.status) && isHRManager && (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8"
                              onClick={() => openReassignDialog(r)}
                              title={language === 'ar' ? 'تغيير المعتمد الحالي' : 'Change Waiting For'}
                            >
                              <ArrowRightLeft className="h-4 w-4" />
                            </Button>
                          )}
                          {canAct && (
                            <>
                              <Button size="icon" className="h-8 w-8 bg-green-600 hover:bg-green-700" onClick={() => openActionDialog(r, 'approve')} title={language === 'ar' ? 'اعتماد' : 'Approve'}>
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="destructive" className="h-8 w-8" onClick={() => openActionDialog(r, 'reject')} title={language === 'ar' ? 'رفض' : 'Reject'}>
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                          {!['approved', 'rejected', 'cancelled'].includes(r.status) && isHRManager && (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8"
                              onClick={() => handleDeleteRequest(r.id)}
                              title={language === 'ar' ? 'حذف الطلب' : 'Delete Request'}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                  });
                })()}
              </TableBody>
            </Table>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* View Details Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              {language === 'ar' ? 'تفاصيل الطلب' : 'Request Details'}
            </DialogTitle>
            <DialogDescription>
              {selectedRequest?.request_number}
            </DialogDescription>
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-muted-foreground flex items-center gap-1"><User className="h-3 w-3" />{language === 'ar' ? 'الموظف' : 'Employee'}</Label>
                  <p className="font-medium">{getEmployeeName(selectedRequest.employees)}</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground flex items-center gap-1"><Building className="h-3 w-3" />{language === 'ar' ? 'القسم' : 'Department'}</Label>
                  <p className="font-medium">{getDepartmentName(selectedRequest.departments)}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-muted-foreground">{language === 'ar' ? 'نوع الطلب' : 'Request Type'}</Label>
                  <div>{(() => {
                    const info = REQUEST_TYPE_INFO[selectedRequest.request_type] || REQUEST_TYPE_INFO.vacation;
                    const TypeIcon = info.icon;
                    return <Badge className={info.color}><TypeIcon className="h-3 w-3 mr-1" />{language === 'ar' ? info.labelAr : info.labelEn}</Badge>;
                  })()}</div>
                </div>
                <div className="space-y-1">
                  <Label className="text-muted-foreground">{language === 'ar' ? 'الحالة' : 'Status'}</Label>
                  <div>{getStatusBadge(selectedRequest.status)}</div>
                </div>
              </div>

              {selectedRequest.reason && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <Label className="text-muted-foreground flex items-center gap-1"><FileText className="h-3 w-3" />{language === 'ar' ? 'الوصف' : 'Description'}</Label>
                    <p className="text-sm bg-muted p-3 rounded-md">{selectedRequest.reason}</p>
                  </div>
                </>
              )}

              {(selectedRequest.start_date || selectedRequest.end_date) && (
                <>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{language === 'ar' ? 'من تاريخ' : 'From Date'}</Label>
                      <p className="font-medium">{formatDate(selectedRequest.start_date)}</p>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{language === 'ar' ? 'إلى تاريخ' : 'To Date'}</Label>
                      <p className="font-medium">{formatDate(selectedRequest.end_date)}</p>
                    </div>
                  </div>
                </>
              )}

              {(selectedRequest.request_type === 'delay' || selectedRequest.request_type === 'early_leave') && (selectedRequest as any).delay_date && (
                <>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{language === 'ar' ? (selectedRequest.request_type === 'early_leave' ? 'تاريخ الانصراف' : 'تاريخ التأخير') : (selectedRequest.request_type === 'early_leave' ? 'Early Leave Date' : 'Delay Date')}</Label>
                      <p className="font-medium">{(selectedRequest as any).delay_date}</p>
                    </div>
                    {getDelayDurationMinutes(selectedRequest) !== null && (
                      <div className="space-y-1">
                        <Label className="text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{language === 'ar' ? (selectedRequest.request_type === 'early_leave' ? 'مدة الانصراف المبكر' : 'مدة التأخير') : (selectedRequest.request_type === 'early_leave' ? 'Early Leave Duration' : 'Delay Duration')}</Label>
                        <p className="font-medium">{formatDurationMinutes(getDelayDurationMinutes(selectedRequest)!)}</p>
                      </div>
                    )}
                  </div>
                </>
              )}

              {selectedRequest.request_type === 'expense_refund' && selectedRequest.amount && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <Label className="text-muted-foreground flex items-center gap-1"><DollarSign className="h-3 w-3" />{language === 'ar' ? 'المبلغ' : 'Amount'}</Label>
                    <p className="font-medium text-lg">{selectedRequest.amount?.toLocaleString()} {language === 'ar' ? 'ر.س' : 'SAR'}</p>
                  </div>
                </>
              )}

              {selectedRequest.request_type === 'penalty_deduction' && (
                <>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-muted-foreground flex items-center gap-1"><AlertTriangle className="h-3 w-3" />{language === 'ar' ? 'مبلغ الخصم' : 'Deduction Amount'}</Label>
                      <p className="font-medium text-lg">{selectedRequest.deduction_amount?.toLocaleString()}</p>
                    </div>
                    {selectedRequest.deduction_date && (
                      <div className="space-y-1">
                        <Label className="text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{language === 'ar' ? 'تاريخ المخالفة' : 'Violation Date'}</Label>
                        <p className="font-medium">{formatDate(selectedRequest.deduction_date)}</p>
                      </div>
                    )}
                  </div>
                </>
              )}

              {selectedRequest.notes && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <Label className="text-muted-foreground flex items-center gap-1"><MessageSquare className="h-3 w-3" />{language === 'ar' ? 'ملاحظات' : 'Notes'}</Label>
                    <p className="text-sm bg-muted p-3 rounded-md">{selectedRequest.notes}</p>
                  </div>
                </>
              )}

              {(selectedRequest.attachment_url || selectedRequest.expense_receipt_url) && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <Label className="text-muted-foreground flex items-center gap-1"><Paperclip className="h-3 w-3" />{language === 'ar' ? 'المرفقات' : 'Attachments'}</Label>
                    <div className="flex flex-col gap-1">
                      {selectedRequest.attachment_url && (
                        <a href={selectedRequest.attachment_url} target="_blank" rel="noopener noreferrer" className="text-primary underline flex items-center gap-1 text-sm">
                          <Paperclip className="h-3 w-3" />
                          {language === 'ar' ? 'عرض المرفق' : 'View Attachment'}
                        </a>
                      )}
                      {selectedRequest.expense_receipt_url && selectedRequest.expense_receipt_url !== selectedRequest.attachment_url && (
                        <a href={selectedRequest.expense_receipt_url} target="_blank" rel="noopener noreferrer" className="text-primary underline flex items-center gap-1 text-sm">
                          <Paperclip className="h-3 w-3" />
                          {language === 'ar' ? 'عرض الإيصال' : 'View Receipt'}
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}

              {selectedRequest.rejection_reason && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <Label className="text-muted-foreground text-red-600">{language === 'ar' ? 'سبب الرفض' : 'Rejection Reason'}</Label>
                    <p className="text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md text-red-700 dark:text-red-300">{selectedRequest.rejection_reason}</p>
                  </div>
                </>
              )}

              {selectedRequest.approval_comments && (
                <>
                  <Separator />
                  <div className="space-y-1">
                    <Label className="text-muted-foreground text-green-600">{language === 'ar' ? 'تعليقات الاعتماد' : 'Approval Comments'}</Label>
                    <p className="text-sm bg-green-50 dark:bg-green-900/20 p-3 rounded-md text-green-700 dark:text-green-300 whitespace-pre-wrap">{selectedRequest.approval_comments}</p>
                  </div>
                </>
              )}

              <Separator />

              <RequestApprovalHistory request={selectedRequest} language={language as 'en' | 'ar'} />

              <Separator />

              <div className="text-xs text-muted-foreground">
                {language === 'ar' ? 'تاريخ الإنشاء:' : 'Created:'} {formatDate(selectedRequest.created_at)}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={closeViewDialog}>{language === 'ar' ? 'إغلاق' : 'Close'}</Button>
            {selectedRequest && canTakeAction(selectedRequest) && (
              <div className="flex gap-2">
                <Button className="bg-green-600 hover:bg-green-700" onClick={() => { closeViewDialog(); openActionDialog(selectedRequest, 'approve'); }}>
                  <Check className="h-4 w-4 mr-1" />{language === 'ar' ? 'اعتماد' : 'Approve'}
                </Button>
                <Button variant="destructive" onClick={() => { closeViewDialog(); openActionDialog(selectedRequest, 'reject'); }}>
                  <X className="h-4 w-4 mr-1" />{language === 'ar' ? 'رفض' : 'Reject'}
                </Button>
              </div>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reassign Waiting Approver Dialog */}
      <Dialog open={reassignDialogOpen} onOpenChange={setReassignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{language === 'ar' ? 'تغيير المعتمد الحالي' : 'Change Waiting For'}</DialogTitle>
            <DialogDescription>
              {reassignRequest?.request_number} - {language === 'ar' ? 'اختر المعتمد الحالي' : 'Select the current approver'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>{language === 'ar' ? 'بانتظار اعتماد' : 'Waiting For'}</Label>
              <Select value={selectedReassignUserId} onValueChange={setSelectedReassignUserId}>
                <SelectTrigger>
                  <SelectValue placeholder={language === 'ar' ? 'اختر المعتمد' : 'Select approver'} />
                </SelectTrigger>
                <SelectContent>
                  {reassignOptions.map((option) => (
                    <SelectItem key={option.user_id} value={option.user_id}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeReassignDialog}>{language === 'ar' ? 'إلغاء' : 'Cancel'}</Button>
            <Button onClick={handleReassignApprover} disabled={reassigning || !selectedReassignUserId}>
              {reassigning && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {language === 'ar' ? 'حفظ' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Action Dialog (Approve/Reject with Comment) */}
      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {actionType === 'approve' ? (
                <><Check className="h-5 w-5 text-green-600" />{language === 'ar' ? 'تأكيد الاعتماد' : 'Confirm Approval'}</>
              ) : (
                <><X className="h-5 w-5 text-red-600" />{language === 'ar' ? 'تأكيد الرفض' : 'Confirm Rejection'}</>
              )}
            </DialogTitle>
            <DialogDescription>
              {selectedRequest?.request_number} - {getEmployeeName(selectedRequest?.employees)}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>{actionType === 'reject' ? (language === 'ar' ? 'سبب الرفض *' : 'Rejection Reason *') : (language === 'ar' ? 'تعليق (اختياري)' : 'Comment (Optional)')}</Label>
              <Textarea 
                placeholder={actionType === 'reject' ? (language === 'ar' ? 'أدخل سبب الرفض...' : 'Enter rejection reason...') : (language === 'ar' ? 'أضف تعليقاً...' : 'Add a comment...')} 
                value={actionComment} 
                onChange={(e) => setActionComment(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeActionDialog}>{language === 'ar' ? 'إلغاء' : 'Cancel'}</Button>
            <Button 
              variant={actionType === 'reject' ? 'destructive' : 'default'} 
              className={actionType === 'approve' ? 'bg-green-600 hover:bg-green-700' : ''}
              onClick={handleAction} 
              disabled={processing || (actionType === 'reject' && !actionComment.trim())}
            >
              {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {actionType === 'approve' ? (
                <><Check className="h-4 w-4 mr-1" />{language === 'ar' ? 'اعتماد' : 'Approve'}</>
              ) : (
                <><X className="h-4 w-4 mr-1" />{language === 'ar' ? 'رفض' : 'Reject'}</>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeeRequestApprovals;
