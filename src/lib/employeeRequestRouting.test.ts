import { test } from "node:test";
import { strict as assert } from "node:assert";
import { selectDirectManagerAuthority } from "./employeeRequestRouting";

const maged = "maged-user";
const malak = "malak-user";
const shrouk = "shrouk-user";
const dataEntry = "data-entry-department";
const technology = "technology-department";
const ai = "ai-department";

const requestApprover = (department_id: string, admin_order = 0) => ({
  department_id,
  user_id: maged,
  admin_order,
  approve_employee_request: true,
  is_department_manager: false,
});

test("uses the direct manager's authority in a department where the employee is a member", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: dataEntry,
    directManagerUserId: maged,
    submitterUserId: malak,
    employeeDepartmentIds: [dataEntry, technology],
    authorities: [requestApprover(technology)],
  });

  assert.deepEqual(result, requestApprover(technology));
});

test("prefers the employee's primary department when the manager approves in both", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: dataEntry,
    directManagerUserId: maged,
    submitterUserId: malak,
    employeeDepartmentIds: [dataEntry, technology],
    authorities: [requestApprover(technology), requestApprover(dataEntry, 2)],
  });

  assert.equal(result?.department_id, dataEntry);
});

test("does not use a manager's authority in an unrelated department", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: dataEntry,
    directManagerUserId: maged,
    submitterUserId: malak,
    employeeDepartmentIds: [dataEntry],
    authorities: [requestApprover(technology)],
  });

  assert.equal(result, null);
});

test("does not route a request to the submitter as their own manager", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: technology,
    directManagerUserId: maged,
    submitterUserId: maged,
    employeeDepartmentIds: [technology],
    authorities: [requestApprover(technology)],
  });

  assert.equal(result, null);
});

test("routes Shrouk to her Department Manager even when the Req switch is off", () => {
  const departmentManager = {
    department_id: ai,
    user_id: maged,
    admin_order: 0,
    approve_employee_request: false,
    is_department_manager: true,
  };
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: ai,
    directManagerUserId: maged,
    submitterUserId: shrouk,
    employeeDepartmentIds: [ai],
    authorities: [departmentManager],
  });

  assert.deepEqual(result, departmentManager);
});

test("does not treat an admin with both request permissions disabled as an approver", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: ai,
    directManagerUserId: maged,
    submitterUserId: shrouk,
    employeeDepartmentIds: [ai],
    authorities: [{
      department_id: ai,
      user_id: maged,
      admin_order: 0,
      approve_employee_request: false,
      is_department_manager: false,
    }],
  });

  assert.equal(result, null);
});
