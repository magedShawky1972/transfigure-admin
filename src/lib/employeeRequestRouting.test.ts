import { test } from "node:test";
import { strict as assert } from "node:assert";
import { selectDirectManagerAuthority } from "./employeeRequestRouting";

const maged = "maged-user";
const malak = "malak-user";
const dataEntry = "data-entry-department";
const technology = "technology-department";

test("uses the direct manager's authority in a department where the employee is a member", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: dataEntry,
    directManagerUserId: maged,
    submitterUserId: malak,
    employeeDepartmentIds: [dataEntry, technology],
    authorities: [
      { department_id: technology, user_id: maged, admin_order: 0 },
    ],
  });

  assert.deepEqual(result, { department_id: technology, user_id: maged, admin_order: 0 });
});

test("prefers the employee's primary department when the manager approves in both", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: dataEntry,
    directManagerUserId: maged,
    submitterUserId: malak,
    employeeDepartmentIds: [dataEntry, technology],
    authorities: [
      { department_id: technology, user_id: maged, admin_order: 0 },
      { department_id: dataEntry, user_id: maged, admin_order: 2 },
    ],
  });

  assert.equal(result?.department_id, dataEntry);
});

test("does not use a manager's authority in an unrelated department", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: dataEntry,
    directManagerUserId: maged,
    submitterUserId: malak,
    employeeDepartmentIds: [dataEntry],
    authorities: [
      { department_id: technology, user_id: maged, admin_order: 0 },
    ],
  });

  assert.equal(result, null);
});

test("does not route a request to the submitter as their own manager", () => {
  const result = selectDirectManagerAuthority({
    primaryDepartmentId: technology,
    directManagerUserId: maged,
    submitterUserId: maged,
    employeeDepartmentIds: [technology],
    authorities: [
      { department_id: technology, user_id: maged, admin_order: 0 },
    ],
  });

  assert.equal(result, null);
});
