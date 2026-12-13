import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getHRChainForPayrollCountry } from "@/lib/hrRouting";
import { selectDirectManagerAuthority } from "@/lib/employeeRequestRouting";
import { hasMonthlyRequestAllowance, isMonthlyLimitedRequest, monthlyRequestBounds, MONTHLY_REQUEST_LIMIT_MESSAGE } from "@/lib/monthlyRequestLimit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { format, differenceInDays } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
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
import { Label } from "@/components/ui/label";
import {
  Plus,
  Calendar as CalendarIcon,
  Clock,
  DollarSign,
  FileText,
  Loader2,
  Thermometer,
  Palmtree,
  CheckCircle2,
  XCircle,
  HourglassIcon,
  Upload,
  Paperclip,
  Users,
  MessageSquare,
  AlertTriangle,
  Eye,
  Trash2,
  Home,
} from "lucide-react";

type RequestType = 'sick_leave' | 'vacation' | 'delay' | 'early_leave' | 'expense_refund' | 'experience_certificate' | 'penalty_deduction' | 'work_from_home' | 'other';

const REQUEST_TYPE_INFO: Record<RequestType, { icon: any; labelAr: string; labelEn: string; color: string }> = {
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

const STATUS_INFO: Record<string, { labelAr: string; labelEn: string; color: string; icon: any }> = {
  pending: { labelAr: 'قيد الانتظار', labelEn: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: HourglassIcon },
  manager_approved: { labelAr: 'موافقة المدير', labelEn: 'Manager Approved', color: 'bg-blue-100 text-blue-800', icon: CheckCircle2 },
  hr_pending: { labelAr: 'قيد HR', labelEn: 'HR Pending', color: 'bg-orange-100 text-orange-800', icon: HourglassIcon },
  approved: { labelAr: 'مقبول', labelEn: 'Approved', color: 'bg-green-100 text-green-800', icon: CheckCircle2 },
  rejected: { labelAr: 'مرفوض', labelEn: 'Rejected', color: 'bg-red-100 text-red-800', icon: XCircle },
  cancelled: { labelAr: 'ملغي', labelEn: 'Cancelled', color: 'bg-gray-100 text-gray-800', icon: XCircle },
};

const EmployeeSelfRequests = () => {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [requests, setRequests] = useState<any[]>([]);
  const [vacationBalances, setVacationBalances] = useState<any[]>([]);
  const [currencies, setCurrencies] = useState<any[]>([]);
  const [employee, setEmployee] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<RequestType>('vacation');
  
  // New state for subordinate selection
  const [subordinates, setSubordinates] = useState<any[]>([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('');
  const [currentUserPositionLevel, setCurrentUserPositionLevel] = useState<number | null>(null);

  const [vacationCodeId, setVacationCodeId] = useState<string>('');
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [reason, setReason] = useState('');
  const [delayDate, setDelayDate] = useState<Date | undefined>();
  const [delayMinutes, setDelayMinutes] = useState('');
  const [actualArrival, setActualArrival] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCurrencyId, setExpenseCurrencyId] = useState('');
  const [expenseDescription, setExpenseDescription] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [attachmentFileName, setAttachmentFileName] = useState('');
  const [deductionRules, setDeductionRules] = useState<any[]>([]);
  const [deductionRuleId, setDeductionRuleId] = useState('');
  const [deductionAmount, setDeductionAmount] = useState('');
  const [deductionDate, setDeductionDate] = useState<Date | undefined>();
  const [detailRequest, setDetailRequest] = useState<any>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: empData } = await supabase
        .from('employees')
        .select('id, department_id, job_position_id, payroll_country')
        .eq('user_id', user.id)
        .single();

      if (empData) {
        setEmployee(empData);

        // Check if current user is an HR Manager
        const { data: hrData } = await supabase
          .from('hr_managers')
          .select('id')
          .eq('user_id', user.id)
          .eq('is_active', true)
          .maybeSingle();

        const isHR = !!hrData;

        // Get current user's position level
        let userPositionLevel: number | null = null;
        if (empData.job_position_id) {
          const { data: posData } = await supabase
            .from('job_positions')
            .select('position_level')
            .eq('id', empData.job_position_id)
            .single();
          userPositionLevel = posData?.position_level ?? null;
          setCurrentUserPositionLevel(userPositionLevel);
        }

        if (isHR) {
          // HR Manager can submit requests for ANY employee
          const { data: allEmployees } = await supabase
            .from('employees')
            .select('id, first_name, first_name_ar, last_name, last_name_ar, job_position_id')
            .neq('id', empData.id)
            .order('first_name');

          setSubordinates(allEmployees || []);
        } else if (empData.department_id) {
          // Regular managers: fetch subordinates from department hierarchy
          const getAllChildDepartments = async (deptId: string): Promise<string[]> => {
            const { data: children } = await supabase
              .from('departments')
              .select('id')
              .eq('parent_department_id', deptId)
              .eq('is_active', true);
            
            let allIds: string[] = [];
            if (children && children.length > 0) {
              for (const child of children) {
                allIds.push(child.id);
                const grandChildren = await getAllChildDepartments(child.id);
                allIds = [...allIds, ...grandChildren];
              }
            }
            return allIds;
          };

          const childDeptIds = await getAllChildDepartments(empData.department_id);
          const allDeptIds = [empData.department_id, ...childDeptIds];

          const { data: deptEmployees } = await supabase
            .from('employees')
            .select(`
              id, 
              first_name, 
              first_name_ar, 
              last_name, 
              last_name_ar,
              job_position_id,
              job_positions!employees_job_position_id_fkey(position_level)
            `)
            .in('department_id', allDeptIds)
            .neq('id', empData.id);

          const subs = (deptEmployees || []).filter((emp: any) => {
            const empLevel = emp.job_positions?.position_level;
            if (userPositionLevel === null) return false;
            if (empLevel === null || empLevel === undefined) return true;
            return empLevel > userPositionLevel;
          });

          setSubordinates(subs);
        }

        const { data: reqData } = await supabase
          .from('employee_requests')
          .select('*, employees:employee_id(first_name, first_name_ar, last_name, last_name_ar)')
          .or(`employee_id.eq.${empData.id},submitted_by_id.eq.${empData.id}`)
          .order('created_at', { ascending: false });

        setRequests(await attachDelayDurations(reqData || []));

        // Initial balance load will be handled by fetchVacationBalances via useEffect
      }

      const { data: currData } = await supabase
        .from('currencies')
        .select('id, currency_code, currency_name')
        .eq('is_active', true);

      setCurrencies(currData || []);

      // Fetch active deduction rules
      const { data: rulesData } = await supabase
        .from('deduction_rules')
        .select('*')
        .eq('is_active', true)
        .order('rule_name');

      setDeductionRules(rulesData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRequest = async (requestId: string) => {
    const confirmMsg = language === 'ar' ? 'هل أنت متأكد من حذف هذا الطلب؟' : 'Are you sure you want to delete this request?';
    if (!confirm(confirmMsg)) return;

    try {
      const { error } = await supabase
        .from('employee_requests')
        .delete()
        .eq('id', requestId)
        .in('status', ['pending', 'manager_approved', 'hr_pending']);

      if (error) throw error;

      setRequests(prev => prev.filter(r => r.id !== requestId));
      toast({ title: language === 'ar' ? 'تم حذف الطلب بنجاح' : 'Request deleted successfully' });
    } catch (error: any) {
      toast({ title: language === 'ar' ? 'خطأ في حذف الطلب' : 'Error deleting request', description: error.message, variant: 'destructive' });
    }
  };

  const resetForm = () => {
    setVacationCodeId('');
    setStartDate(undefined);
    setEndDate(undefined);
    setReason('');
    setDelayDate(undefined);
    setDelayMinutes('');
    setActualArrival('');
    setExpenseAmount('');
    setExpenseCurrencyId('');
    setExpenseDescription('');
    setAttachmentUrl('');
    setAttachmentFileName('');
    setDeductionRuleId('');
    setDeductionAmount('');
    setDeductionDate(undefined);
    setSelectedEmployeeId(''); // Reset to self
  };

  // Fetch vacation balances for selected employee - auto-create missing types
  const fetchVacationBalances = async (employeeId: string) => {
    const currentYear = new Date().getFullYear();

    const { data: existingTypes } = await supabase
      .from('employee_vacation_types')
      .select('id, vacation_code_id, balance, used_days, vacation_codes(name_en, name_ar)')
      .eq('employee_id', employeeId)
      .eq('year', currentYear);

    // Only show vacation types that are already assigned to this employee
    setVacationBalances(existingTypes || []);

    setVacationCodeId(''); // Reset vacation code when employee changes
  };

  // When selectedEmployeeId changes, fetch that employee's balances
  useEffect(() => {
    if (dialogOpen) {
      const targetId = selectedEmployeeId || employee?.id;
      if (targetId) {
        fetchVacationBalances(targetId);
      }
    }
  }, [selectedEmployeeId, dialogOpen, employee?.id]);

  const calculateTotalDays = () => {
    if (startDate && endDate) {
      return differenceInDays(endDate, startDate) + 1;
    }
    return 0;
  };

  const getAvailableBalance = () => {
    if (!vacationCodeId) return 0;
    const balance = vacationBalances.find((b: any) => b.vacation_code_id === vacationCodeId);
    if (balance) {
      return balance.balance - balance.used_days;
    }
    return 0;
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `employee-requests/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('attachments')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('attachments')
        .getPublicUrl(filePath);

      setAttachmentUrl(publicUrl);
      setAttachmentFileName(file.name);

      toast({
        title: language === 'ar' ? 'نجح' : 'Success',
        description: language === 'ar' ? 'تم رفع المرفق بنجاح' : 'Attachment uploaded successfully',
      });
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  const requiresAttachment = (type: RequestType): boolean => {
    return type === 'sick_leave' || type === 'expense_refund';
  };

  const handleSubmit = async () => {
    if (!employee) return;

    if (isMonthlyLimitedRequest(selectedType) && !delayDate) {
      toast({ title: 'Date required', description: 'Select a date for the Delay or Early Leave request.', variant: 'destructive' });
      return;
    }

    // Validate mandatory attachment for sick_leave and expense_refund
    if (requiresAttachment(selectedType) && !attachmentUrl) {
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: language === 'ar' ? 'المرفق إلزامي لهذا النوع من الطلبات' : 'Attachment is mandatory for this request type',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);
    try {
      // Determine target employee - use selected subordinate or self
      const targetEmployeeId = selectedEmployeeId || employee.id;
      const isOnBehalf = selectedEmployeeId && selectedEmployeeId !== employee.id;
      
      // Get the current user
      const { data: { user } } = await supabase.auth.getUser();

      if (isMonthlyLimitedRequest(selectedType) && delayDate) {
        const { start, end } = monthlyRequestBounds(format(delayDate, 'yyyy-MM-dd'));
        const { count, error: countError } = await supabase
          .from('employee_requests')
          .select('id', { count: 'exact', head: true })
          .eq('employee_id', targetEmployeeId)
          .in('request_type', ['delay', 'early_leave'])
          .not('status', 'in', '(rejected,cancelled)')
          .gte('delay_date', start)
          .lt('delay_date', end);
        if (countError) throw countError;
        if (!hasMonthlyRequestAllowance(count ?? 0)) throw new Error(MONTHLY_REQUEST_LIMIT_MESSAGE);
      }

      // Get the target employee's department and direct manager (important when HR submits for another dept)
      let targetDepartmentId = employee.department_id;
      let directManagerUserId: string | null = null;
      const { data: targetEmp } = await supabase
        .from('employees')
        .select('department_id, manager_id, user_id')
        .eq('id', targetEmployeeId)
        .maybeSingle();

      if (targetEmp?.department_id) {
        targetDepartmentId = targetEmp.department_id;
      }

      if (targetEmp?.manager_id) {
        const { data: managerEmp } = await supabase
          .from('employees')
          .select('user_id')
          .eq('id', targetEmp.manager_id)
          .maybeSingle();
        directManagerUserId = managerEmp?.user_id || null;
      }

      const employeeDepartmentIds = [targetDepartmentId].filter(Boolean) as string[];
      const targetUserId = targetEmp?.user_id || (targetEmployeeId === employee.id ? user?.id : null);
      if (targetUserId) {
        const { data: departmentMemberships } = await supabase
          .from('department_members')
          .select('department_id')
          .eq('user_id', targetUserId);
        departmentMemberships?.forEach((membership) => {
          if (!employeeDepartmentIds.includes(membership.department_id)) {
            employeeDepartmentIds.push(membership.department_id);
          }
        });
      }
      
      const requestData: any = {
        employee_id: targetEmployeeId,
        request_type: selectedType,
        department_id: targetDepartmentId,
        reason,
        // "Other" requests go directly to HR Manager
        ...(selectedType === 'other' ? { status: 'hr_pending' } : {}),
      };
      
      // Only set submitted_by_id if submitting on behalf of someone else
      if (isOnBehalf) {
        requestData.submitted_by_id = employee.id;
      }

      // For non-other requests, check routing
      if (selectedType !== 'other' && user) {
        const submitterUserId = user.id;

        let directManagerAdminRecord: any = null;
        if (directManagerUserId && directManagerUserId !== submitterUserId && employeeDepartmentIds.length > 0) {
          const { data: managerAuthorities } = await supabase
            .from('department_admins')
            .select('department_id, user_id, admin_order, approve_employee_request, is_department_manager')
            .in('department_id', employeeDepartmentIds)
            .eq('user_id', directManagerUserId);
          directManagerAdminRecord = selectDirectManagerAuthority({
            primaryDepartmentId: targetDepartmentId,
            directManagerUserId,
            submitterUserId,
            employeeDepartmentIds,
            authorities: managerAuthorities || [],
          });
          if (directManagerAdminRecord) {
            targetDepartmentId = directManagerAdminRecord.department_id;
            requestData.department_id = targetDepartmentId;
          }
        }

        // Check if the submitter is a department admin (manager) in the TARGET department
        const { data: submitterAdminRecord } = await supabase
          .from('department_admins')
          .select('user_id, admin_order')
          .eq('department_id', targetDepartmentId)
          .eq('user_id', submitterUserId)
          .or('approve_employee_request.eq.true,is_department_manager.eq.true')
          .maybeSingle();

        if (directManagerAdminRecord) {
          // Always route employee requests to the employee's direct manager first when available.
          requestData.current_approval_level = directManagerAdminRecord.admin_order;
          requestData.current_phase = 'manager';
          requestData.status = 'pending';
        } else if (submitterAdminRecord) {
          // Submitter IS a department approver - check if there is a higher-level
          // approver above them in the chain (greater admin_order = higher rank).
          // If yes, route there first.
          const { data: higherApprovers } = await supabase
            .from('department_admins')
            .select('user_id, admin_order')
            .eq('department_id', targetDepartmentId)
            .or('approve_employee_request.eq.true,is_department_manager.eq.true')
            .gt('admin_order', submitterAdminRecord.admin_order)
            .order('admin_order')
            .limit(1);

          if (higherApprovers && higherApprovers.length > 0) {
            // Route to the next-higher approver above the submitter
            requestData.current_approval_level = higherApprovers[0].admin_order;
            requestData.current_phase = 'manager';
            requestData.status = 'pending';
          } else {
            // Submitter is the top approver - skip directly to HR (region chain by payroll country)
            const hrChain = await getHRChainForPayrollCountry(employee?.payroll_country);

            requestData.current_phase = 'hr';
            requestData.status = 'manager_approved';
            requestData.manager_approved_at = new Date().toISOString();
            requestData.manager_approved_by = submitterUserId;
            requestData.current_approval_level = hrChain[0]?.admin_order ?? 0;
          }
        } else {
          // Submitter is NOT the target department manager - route to department manager first
          const { data: deptAdmins } = await supabase
            .from('department_admins')
            .select('user_id, admin_order')
            .eq('department_id', targetDepartmentId)
            .or('approve_employee_request.eq.true,is_department_manager.eq.true')
            .order('admin_order');

          if (deptAdmins && deptAdmins.length > 0) {
            const firstValidApprover = deptAdmins[0];
            requestData.current_approval_level = firstValidApprover.admin_order;
            requestData.current_phase = 'manager';
            requestData.status = 'pending';
          } else {
            // No department-level approver exists - route directly to HR Manager (region chain by payroll country)
            const hrChain = await getHRChainForPayrollCountry(employee?.payroll_country);

            requestData.current_phase = 'hr';
            requestData.status = 'manager_approved';
            requestData.manager_approved_at = new Date().toISOString();
            requestData.manager_approved_by = submitterUserId;
            requestData.current_approval_level = hrChain[0]?.admin_order ?? 0;
          }
        }
      }

      if (selectedType === 'sick_leave' || selectedType === 'vacation') {
        requestData.vacation_code_id = vacationCodeId || null;
        requestData.start_date = startDate ? format(startDate, 'yyyy-MM-dd') : null;
        requestData.end_date = endDate ? format(endDate, 'yyyy-MM-dd') : null;
        requestData.total_days = calculateTotalDays();
      }

      if (selectedType === 'work_from_home') {
        requestData.start_date = startDate ? format(startDate, 'yyyy-MM-dd') : null;
        requestData.end_date = endDate ? format(endDate, 'yyyy-MM-dd') : null;
        requestData.total_days = calculateTotalDays();
      }

      if (selectedType === 'sick_leave' || selectedType === 'other') {
        requestData.attachment_url = attachmentUrl || null;
      }

      if (selectedType === 'delay' || selectedType === 'early_leave') {
        requestData.delay_date = delayDate ? format(delayDate, 'yyyy-MM-dd') : null;
        let computedDelayMinutes = parseInt(delayMinutes);
        if (!Number.isFinite(computedDelayMinutes) && requestData.delay_date) {
          const { data: timesheet } = await supabase
            .from('timesheets')
            .select('late_minutes, early_leave_minutes')
            .eq('employee_id', targetEmployeeId)
            .eq('work_date', requestData.delay_date)
            .maybeSingle();
          computedDelayMinutes = selectedType === 'early_leave'
            ? Number(timesheet?.early_leave_minutes)
            : Number(timesheet?.late_minutes);
        }
        requestData.delay_minutes = Number.isFinite(computedDelayMinutes) ? computedDelayMinutes : null;
        requestData.actual_arrival_time = actualArrival || null;
      }

      if (selectedType === 'expense_refund') {
        requestData.expense_amount = parseFloat(expenseAmount);
        requestData.expense_currency_id = expenseCurrencyId;
        requestData.expense_description = expenseDescription;
        requestData.expense_receipt_url = attachmentUrl;
      }

      if (selectedType === 'penalty_deduction') {
        requestData.deduction_rule_id = deductionRuleId || null;
        requestData.deduction_amount = deductionAmount ? parseFloat(deductionAmount) : 0;
        requestData.deduction_date = deductionDate ? format(deductionDate, 'yyyy-MM-dd') : null;
      }

      const { error } = await supabase.from('employee_requests').insert(requestData);

      if (error) throw error;

      toast({
        title: language === 'ar' ? 'نجح' : 'Success',
        description: language === 'ar' ? 'تم إرسال الطلب بنجاح' : 'Request submitted successfully',
      });

      setDialogOpen(false);
      resetForm();
      fetchData();
    } catch (error: any) {
      toast({ title: language === 'ar' ? 'خطأ' : 'Error', description: error.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{language === 'ar' ? 'طلبات الموظف' : 'Employee Requests'}</h1>
        <Button onClick={() => { resetForm(); setDialogOpen(true); }}>
          <Plus className="h-4 w-4 mr-2" />
          {language === 'ar' ? 'طلب جديد' : 'New Request'}
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {(Object.keys(REQUEST_TYPE_INFO) as RequestType[]).map((type) => {
          const info = REQUEST_TYPE_INFO[type];
          const Icon = info.icon;
          return (
            <Card key={type} className="cursor-pointer hover:shadow-md" onClick={() => { setSelectedType(type); resetForm(); setDialogOpen(true); }}>
              <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                <Icon className="h-8 w-8 mb-2 text-primary" />
                <span className="text-sm font-medium">{language === 'ar' ? info.labelAr : info.labelEn}</span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {vacationBalances.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-lg">{language === 'ar' ? 'أرصدة الإجازات' : 'Vacation Balances'}</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {vacationBalances.map((balance: any) => (
                <div key={balance.id} className="p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? balance.vacation_codes?.name_ar || balance.vacation_codes?.name_en : balance.vacation_codes?.name_en}</p>
                  <p className="text-xl font-bold text-primary">{balance.balance - balance.used_days}<span className="text-sm font-normal text-muted-foreground ml-1">/ {balance.balance}</span></p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle className="text-lg">{language === 'ar' ? 'سجل الطلبات' : 'Request History'}</CardTitle></CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{language === 'ar' ? 'رقم الطلب' : 'Request #'}</TableHead>
                  <TableHead>{language === 'ar' ? 'اسم الموظف' : 'Employee'}</TableHead>
                  <TableHead>{language === 'ar' ? 'النوع' : 'Type'}</TableHead>
                  <TableHead>{language === 'ar' ? 'الحالة' : 'Status'}</TableHead>
                  <TableHead>{language === 'ar' ? 'التاريخ' : 'Date'}</TableHead>
                  <TableHead>{language === 'ar' ? 'تفاصيل' : 'Details'}</TableHead>
                  <TableHead>{language === 'ar' ? 'إجراء' : 'Action'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.length === 0 ? (
                  <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground">{language === 'ar' ? 'لا توجد طلبات' : 'No requests found'}</TableCell></TableRow>
                ) : requests.map((request: any) => {
                  const typeInfo = REQUEST_TYPE_INFO[request.request_type as RequestType];
                  const statusInfo = STATUS_INFO[request.status] || STATUS_INFO.pending;
                  const TypeIcon = typeInfo?.icon || FileText;
                  const StatusIcon = statusInfo.icon;
                  const emp = request.employees;
                  const empName = emp
                    ? (language === 'ar'
                      ? `${emp.first_name_ar || emp.first_name} ${emp.last_name_ar || emp.last_name}`
                      : `${emp.first_name} ${emp.last_name}`)
                    : '-';
                  return (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono text-sm">{request.request_number}</TableCell>
                      <TableCell className="text-sm font-medium">{empName}</TableCell>
                      <TableCell><Badge className={typeInfo?.color || ''}><TypeIcon className="h-3 w-3 mr-1" />{language === 'ar' ? typeInfo?.labelAr : typeInfo?.labelEn}</Badge></TableCell>
                      <TableCell><Badge className={statusInfo.color}><StatusIcon className="h-3 w-3 mr-1" />{language === 'ar' ? statusInfo.labelAr : statusInfo.labelEn}</Badge></TableCell>
                      <TableCell className="text-sm">{format(new Date(request.created_at), 'yyyy-MM-dd')}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => setDetailRequest(request)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                      <TableCell>
                        {['pending', 'manager_approved', 'hr_pending'].includes(request.status) && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteRequest(request.id)}
                            title={language === 'ar' ? 'حذف الطلب' : 'Delete Request'}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{language === 'ar' ? REQUEST_TYPE_INFO[selectedType].labelAr : REQUEST_TYPE_INFO[selectedType].labelEn}</DialogTitle>
          </DialogHeader>
          
          {/* Removed Tabs component - now shows only the selected type form */}
          <div className="space-y-4 py-4">
            {/* Employee selector for managers - only show if user has subordinates */}
            {subordinates.length > 0 && (
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  {language === 'ar' ? 'تقديم الطلب باسم' : 'Submit request for'}
                </Label>
                <Select value={selectedEmployeeId || 'self'} onValueChange={(val) => setSelectedEmployeeId(val === 'self' ? '' : val)}>
                  <SelectTrigger>
                    <SelectValue placeholder={language === 'ar' ? 'نفسي' : 'Myself'} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="self">
                      {language === 'ar' ? 'نفسي' : 'Myself'}
                    </SelectItem>
                    {subordinates.map((sub: any) => (
                      <SelectItem key={sub.id} value={sub.id}>
                        {language === 'ar' 
                          ? `${sub.first_name_ar || sub.first_name} ${sub.last_name_ar || sub.last_name}`
                          : `${sub.first_name} ${sub.last_name}`
                        }
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            
            {(selectedType === 'sick_leave' || selectedType === 'vacation') && (
              <>
                <Select value={vacationCodeId} onValueChange={setVacationCodeId}>
                  <SelectTrigger><SelectValue placeholder={language === 'ar' ? 'نوع الإجازة' : 'Leave Type'} /></SelectTrigger>
                  <SelectContent>
                    {vacationBalances.map((b: any) => (
                      <SelectItem key={b.vacation_code_id} value={b.vacation_code_id}>
                        {language === 'ar' ? b.vacation_codes?.name_ar || b.vacation_codes?.name_en : b.vacation_codes?.name_en} ({b.balance - b.used_days} {language === 'ar' ? 'متاح' : 'avail'})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {vacationCodeId && (
                  <div className={`p-2 rounded text-sm ${calculateTotalDays() > getAvailableBalance() ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {language === 'ar' ? 'المتاح:' : 'Available:'} {getAvailableBalance()} | {language === 'ar' ? 'المطلوب:' : 'Requested:'} {calculateTotalDays()}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{startDate ? format(startDate, 'yyyy-MM-dd') : (language === 'ar' ? 'من' : 'From')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={startDate} onSelect={setStartDate} /></PopoverContent></Popover>
                  <Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{endDate ? format(endDate, 'yyyy-MM-dd') : (language === 'ar' ? 'إلى' : 'To')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={endDate} onSelect={setEndDate} /></PopoverContent></Popover>
                </div>
              </>
            )}
            {selectedType === 'work_from_home' && (
              <div className="grid grid-cols-2 gap-4">
                <Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{startDate ? format(startDate, 'yyyy-MM-dd') : (language === 'ar' ? 'من' : 'From')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={startDate} onSelect={setStartDate} /></PopoverContent></Popover>
                <Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{endDate ? format(endDate, 'yyyy-MM-dd') : (language === 'ar' ? 'إلى' : 'To')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={endDate} onSelect={setEndDate} /></PopoverContent></Popover>
              </div>
            )}


            {/* Sick Leave Attachment - Mandatory */}
            {selectedType === 'sick_leave' && (
              <div className="space-y-2">
                <Label className="flex items-center gap-1">
                  {language === 'ar' ? 'المرفق (إلزامي)' : 'Attachment (Required)'}
                  <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*,.pdf"
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex-1"
                  >
                    {uploading ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4 mr-2" />
                    )}
                    {language === 'ar' ? 'رفع مرفق' : 'Upload Attachment'}
                  </Button>
                  {attachmentFileName && (
                    <div className="flex items-center gap-1 text-sm text-green-600">
                      <Paperclip className="h-4 w-4" />
                      <span className="truncate max-w-[150px]">{attachmentFileName}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {isMonthlyLimitedRequest(selectedType) && (
              <div role="note" className="rounded-md border bg-muted p-3 text-sm text-muted-foreground">
                Monthly allowance: 2 combined Delay and Early Leave requests per employee, based on the requested date’s calendar month. Pending and approved requests count; rejected and cancelled requests do not.
              </div>
            )}

            {selectedType === 'delay' && (
              <>
                <Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{delayDate ? format(delayDate, 'yyyy-MM-dd') : (language === 'ar' ? 'تاريخ التأخير' : 'Delay Date')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={delayDate} onSelect={setDelayDate} /></PopoverContent></Popover>
                <Input type="number" placeholder={language === 'ar' ? 'الدقائق' : 'Minutes'} value={delayMinutes} onChange={(e) => setDelayMinutes(e.target.value)} />
                <Input type="time" value={actualArrival} onChange={(e) => setActualArrival(e.target.value)} />
              </>
            )}

            {selectedType === 'early_leave' && (
              <>
                <Popover><PopoverTrigger asChild><Button variant="outline" className="w-full justify-start"><CalendarIcon className="mr-2 h-4 w-4" />{delayDate ? format(delayDate, 'yyyy-MM-dd') : (language === 'ar' ? 'تاريخ الانصراف' : 'Early Leave Date')}</Button></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={delayDate} onSelect={setDelayDate} /></PopoverContent></Popover>
                <Input type="number" placeholder={language === 'ar' ? 'الدقائق' : 'Minutes'} value={delayMinutes} onChange={(e) => setDelayMinutes(e.target.value)} />
                <Input type="time" value={actualArrival} onChange={(e) => setActualArrival(e.target.value)} />
              </>
            )}

            {selectedType === 'expense_refund' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Input type="number" step="0.01" placeholder={language === 'ar' ? 'المبلغ' : 'Amount'} value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} />
                  <Select value={expenseCurrencyId} onValueChange={setExpenseCurrencyId}>
                    <SelectTrigger><SelectValue placeholder={language === 'ar' ? 'العملة' : 'Currency'} /></SelectTrigger>
                    <SelectContent>{currencies.map((c: any) => <SelectItem key={c.id} value={c.id}>{c.currency_code}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <Textarea placeholder={language === 'ar' ? 'وصف المصروفات' : 'Expense Description'} value={expenseDescription} onChange={(e) => setExpenseDescription(e.target.value)} />
                
                {/* Expense Refund Attachment - Mandatory */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-1">
                    {language === 'ar' ? 'إيصال المصروفات (إلزامي)' : 'Expense Receipt (Required)'}
                    <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*,.pdf"
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="flex-1"
                    >
                      {uploading ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4 mr-2" />
                      )}
                      {language === 'ar' ? 'رفع الإيصال' : 'Upload Receipt'}
                    </Button>
                    {attachmentFileName && (
                      <div className="flex items-center gap-1 text-sm text-green-600">
                        <Paperclip className="h-4 w-4" />
                        <span className="truncate max-w-[150px]">{attachmentFileName}</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {selectedType === 'penalty_deduction' && (
              <>
                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'قاعدة الخصم' : 'Deduction Rule'}</Label>
                  <Select value={deductionRuleId} onValueChange={setDeductionRuleId}>
                    <SelectTrigger><SelectValue placeholder={language === 'ar' ? 'اختر قاعدة الخصم' : 'Select Deduction Rule'} /></SelectTrigger>
                    <SelectContent>
                      {deductionRules.map((rule: any) => (
                        <SelectItem key={rule.id} value={rule.id}>
                          {language === 'ar' ? rule.rule_name_ar || rule.rule_name : rule.rule_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{language === 'ar' ? 'مبلغ الخصم' : 'Deduction Amount'}</Label>
                    <Input type="number" step="0.01" placeholder={language === 'ar' ? 'المبلغ' : 'Amount'} value={deductionAmount} onChange={(e) => setDeductionAmount(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>{language === 'ar' ? 'تاريخ المخالفة' : 'Violation Date'}</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {deductionDate ? format(deductionDate, 'yyyy-MM-dd') : (language === 'ar' ? 'اختر التاريخ' : 'Select Date')}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={deductionDate} onSelect={setDeductionDate} /></PopoverContent>
                    </Popover>
                  </div>
                </div>
              </>
            )}

            {selectedType === 'other' && (
              <div className="space-y-2">
                <Label>{language === 'ar' ? 'مرفق (اختياري)' : 'Attachment (Optional)'}</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*,.pdf,.doc,.docx"
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="flex-1"
                  >
                    {uploading ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4 mr-2" />
                    )}
                    {language === 'ar' ? 'رفع مرفق' : 'Upload Attachment'}
                  </Button>
                  {attachmentFileName && (
                    <div className="flex items-center gap-1 text-sm text-green-600">
                      <Paperclip className="h-4 w-4" />
                      <span className="truncate max-w-[150px]">{attachmentFileName}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <Textarea placeholder={language === 'ar' ? 'السبب' : 'Reason'} value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>{language === 'ar' ? 'إلغاء' : 'Cancel'}</Button>
            <Button onClick={handleSubmit} disabled={submitting}>{submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{language === 'ar' ? 'إرسال' : 'Submit'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Request Details Dialog */}
      <Dialog open={!!detailRequest} onOpenChange={(open) => !open && setDetailRequest(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{language === 'ar' ? 'تفاصيل الطلب' : 'Request Details'}</DialogTitle>
          </DialogHeader>
          {detailRequest && (() => {
            const typeInfo = REQUEST_TYPE_INFO[detailRequest.request_type as RequestType];
            const statusInfo = STATUS_INFO[detailRequest.status] || STATUS_INFO.pending;
            const emp = detailRequest.employees;
            const empName = emp
              ? (language === 'ar'
                ? `${emp.first_name_ar || emp.first_name} ${emp.last_name_ar || emp.last_name}`
                : `${emp.first_name} ${emp.last_name}`)
              : '-';
            return (
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">{language === 'ar' ? 'رقم الطلب' : 'Request #'}</div>
                  <div className="font-mono">{detailRequest.request_number}</div>
                  
                  <div className="text-muted-foreground">{language === 'ar' ? 'الموظف' : 'Employee'}</div>
                  <div className="font-medium">{empName}</div>
                  
                  <div className="text-muted-foreground">{language === 'ar' ? 'النوع' : 'Type'}</div>
                  <div><Badge className={typeInfo?.color || ''}>{language === 'ar' ? typeInfo?.labelAr : typeInfo?.labelEn}</Badge></div>
                  
                  <div className="text-muted-foreground">{language === 'ar' ? 'الحالة' : 'Status'}</div>
                  <div><Badge className={statusInfo.color}>{language === 'ar' ? statusInfo.labelAr : statusInfo.labelEn}</Badge></div>
                  
                  <div className="text-muted-foreground">{language === 'ar' ? 'تاريخ الإنشاء' : 'Created'}</div>
                  <div>{format(new Date(detailRequest.created_at), 'yyyy-MM-dd HH:mm')}</div>

                  {(detailRequest.request_type === 'vacation' || detailRequest.request_type === 'sick_leave' || detailRequest.request_type === 'work_from_home') && detailRequest.start_date && (
                    <>
                      <div className="text-muted-foreground">{language === 'ar' ? 'من' : 'From'}</div>
                      <div>{detailRequest.start_date}</div>
                      <div className="text-muted-foreground">{language === 'ar' ? 'إلى' : 'To'}</div>
                      <div>{detailRequest.end_date}</div>
                    </>
                  )}

                  {(detailRequest.request_type === 'delay' || detailRequest.request_type === 'early_leave') && (
                    <>
                      <div className="text-muted-foreground">{language === 'ar' ? 'التاريخ' : 'Date'}</div>
                      <div>{detailRequest.delay_date}</div>
                      <div className="text-muted-foreground">{language === 'ar' ? 'المدة' : 'Duration'}</div>
                      <div>{(() => {
                        const minutes = getDelayDurationMinutes(detailRequest);
                        return minutes === null ? '-' : formatDurationMinutes(minutes);
                      })()}</div>
                    </>
                  )}

                  {detailRequest.request_type === 'expense_refund' && (
                    <>
                      <div className="text-muted-foreground">{language === 'ar' ? 'المبلغ' : 'Amount'}</div>
                      <div>{detailRequest.expense_amount}</div>
                    </>
                  )}

                  {detailRequest.request_type === 'penalty_deduction' && (
                    <>
                      <div className="text-muted-foreground">{language === 'ar' ? 'مبلغ الخصم' : 'Deduction Amount'}</div>
                      <div>{detailRequest.deduction_amount}</div>
                      <div className="text-muted-foreground">{language === 'ar' ? 'تاريخ المخالفة' : 'Violation Date'}</div>
                      <div>{detailRequest.deduction_date || '-'}</div>
                    </>
                  )}
                </div>

                {detailRequest.reason && (
                  <div>
                    <div className="text-muted-foreground mb-1">{language === 'ar' ? 'السبب' : 'Reason'}</div>
                    <div className="p-2 bg-muted rounded text-sm">{detailRequest.reason}</div>
                  </div>
                )}

                {detailRequest.rejection_reason && (
                  <div>
                    <div className="text-muted-foreground mb-1">{language === 'ar' ? 'سبب الرفض' : 'Rejection Reason'}</div>
                    <div className="p-2 bg-destructive/10 text-destructive rounded text-sm">{detailRequest.rejection_reason}</div>
                  </div>
                )}

                {detailRequest.attachment_url && (
                  <div>
                    <a href={detailRequest.attachment_url} target="_blank" rel="noopener noreferrer" className="text-primary underline flex items-center gap-1">
                      <Paperclip className="h-3 w-3" />
                      {language === 'ar' ? 'عرض المرفق' : 'View Attachment'}
                    </a>
                  </div>
                )}

                <RequestApprovalHistory request={detailRequest} language={language as 'en' | 'ar'} />
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeeSelfRequests;
