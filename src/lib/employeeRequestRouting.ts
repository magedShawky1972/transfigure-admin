export interface DepartmentApprovalAuthority {
  department_id: string;
  user_id: string;
  admin_order: number;
  approve_employee_request: boolean;
  is_department_manager: boolean;
}

interface DirectManagerAuthorityOptions {
  primaryDepartmentId: string | null;
  directManagerUserId: string | null;
  submitterUserId: string;
  employeeDepartmentIds: string[];
  authorities: DepartmentApprovalAuthority[];
}

/**
 * Finds the direct manager's approval authority within departments where the
 * employee belongs. The primary department wins when it has that authority.
 */
export function selectDirectManagerAuthority({
  primaryDepartmentId,
  directManagerUserId,
  submitterUserId,
  employeeDepartmentIds,
  authorities,
}: DirectManagerAuthorityOptions): DepartmentApprovalAuthority | null {
  if (!directManagerUserId || directManagerUserId === submitterUserId) return null;

  const employeeDepartments = new Set(
    [primaryDepartmentId, ...employeeDepartmentIds].filter((id): id is string => Boolean(id)),
  );

  const matches = authorities.filter(
    (authority) =>
      authority.user_id === directManagerUserId &&
      employeeDepartments.has(authority.department_id) &&
      (authority.approve_employee_request || authority.is_department_manager),
  );

  return matches.sort((a, b) => {
    if (a.department_id === primaryDepartmentId && b.department_id !== primaryDepartmentId) return -1;
    if (b.department_id === primaryDepartmentId && a.department_id !== primaryDepartmentId) return 1;
    return a.admin_order - b.admin_order;
  })[0] ?? null;
}
