# Architecture rules

- Shift Setup resolves a separate zone/type record when classification changes, never mutating a shared zone's type; all existing shift readers continue joining shift_types.

- Shift Generator saves inclusive date-range assignments to the existing shift_assignments table using active profile position eligibility and existing admin-only insert policies; it skips identical saved assignments instead of updating sessions or historical records.

- User Setup's shared Add/Edit Job Position picker keeps its search outside a height-bounded CommandList and uses a modal Popover so dialog focus and short viewports cannot hide or block selection.

- Employee Delay and Early Leave requests share a per-employee calendar-month allowance enforced by a row-locking database trigger; client preflight is advisory, and approval-only updates preserve existing requests so RLS or simultaneous submissions cannot bypass the limit.

- The Auth page handles managed PASSWORD_RECOVERY sessions with the existing password-change form; receiving recovery links must not enable self-service or custom email sending.

- Original Orders Breakdown filters operate on loaded original lines using the same catalog resolver as displayed identifiers; all column criteria combine before grouping and totals so visible rows and amounts agree.

- Sync Orders to Odoo and its Sajel sender share the order-body builder in the edge `_shared` directory so previews, audit bodies, and outgoing requests keep the same root header and attribute ordering.

- The six incoming sales/catalog APIs await the shared KOON relay only after successful local saves; expose and audit a separate delivery result without rolling back local data or automatically retrying insert-only payments. Admin users may manually retry only failed KOON log entries through the authenticated retry function, which relays the saved KOON body without repeating the local save. Saved KOON keys are revealed only on explicit admin request through the authenticated settings function. KOON sends read the admin-selected environment (Test/Production) and its key from the service-role-only settings table on every attempt; only Test may fall back to the existing gateway connection when no Test key is saved, Production never falls back, and a configured-key failure must never fall back to another key. Admin backfill runs select all orders by inclusive integer order-date range, prepare their related customers/catalog/lines/payments in six separately tracked dependency-ordered phases, skip earlier successful deliveries, and process resumable batches without automatic retries of failed items. Preparation may be restarted only when no delivery has been attempted.

- Custom outgoing email transports must check the shared email-policy before any SMTP/provider connection; email-only handlers reject disabled requests before side effects, while mixed workflows keep their non-email operations running.

- Product API upserts must use each target table's unique identity (production product ID, test SKU), because production SKUs are not unique.
- Customers Without Orders uses a paginated security-invoker RPC matching customer phone against non-deleted Purpletransaction orders with inclusive integer date bounds, to preserve RLS and avoid downloading the transaction history. The RPC only lists customers whose registration date falls inside the selected From–To window (inclusive), so only customers registered in that period are reported.
- Payment Method Report uses a paginated security-invoker daily aggregation of non-deleted transactions using integer dates; its RPC and page enforce the latest Reports/payment-method permission or server-validated admin role, so direct calls cannot bypass report security.
- Individual and bulk timesheet recovery share calculation and approval logic; bulk targets only selected employees' visible eligible rows, runs oldest first, and verifies current values on updates to prevent duplicate credits.
- WFH bulk recovery allocates completed approved sessions through a server-validated, row-locking RPC and a read-only allocation ledger; source usage and target reductions commit together to prevent duplicate or unauthorized credits.
- Vacation attendance uses a shared work-duration classifier in ZK processing, timesheet display, and manual saves; read both leave sources before processing so recalculation cannot reintroduce shift lateness or discard vacation punches.- Every account-creation path calls the shared edge `recordUserCreation` after creating the auth user; a profiles insert trigger pre-logs each account as `api`, so an uncompleted entry marks creation outside Edara. Never grant `anon` execute on SQL-executing functions.
