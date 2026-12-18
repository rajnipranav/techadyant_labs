-- ComplyOS v2: board meeting frequency rules (Companies Act s.173). Second batch after comply-v2-registry-sync.sql.
-- APPLIED to production on 2026-12-18 as migration comply_v2_board_meetings, on the owner's explicit yes (begin/commit omitted in the applied copy).
-- Needs the engine's new "latest" option (app/comply2/lib/engine.ts, commit on feature/comply-v2).
-- Source: Companies Act as amended to 1 Apr 2021 (source id ...0009), s.173(1) and s.173(5).
-- s.173(5): a one person company, small company or dormant company is deemed to comply if at least one meeting
-- is held in each half of a CALENDAR year (Jan-Jun, Jul-Dec) and two meetings are at least 90 days apart.
begin;
insert into cv2_rules
 (code, area, title, plain_summary, who_does, who_does_small, who_confidence, who_basis, recurrence, due_rule, applies_when, governing_law, effective_from, source_id, confidence, form_name)
values
 ('MCA_BOARD_MEETING_GAP','company_law','Hold your next board meeting',
  'Hold at least four board meetings a year, with no more than 120 days between two meetings. Record the date of each meeting and we count 120 days from the latest one.',
  'founder',null,'primary',
  'Section 173(1). Small companies, one person companies and dormant companies can follow the half-year rule instead (see the January to June and July to December tasks).',
  'event','{"anchor":"event:board_meeting_held","add":{"days":120},"latest":true}',
  '{"all":[{"in":["private_limited","public","section8","nidhi","producer"],"field":"entity_type"},{"not":{"all":[{"field":"is_small_company","is_true":true}]}}]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000009','primary',null),
 ('MCA_BOARD_MEETING_H1','company_law','Hold a board meeting between January and June',
  'A small company or one person company is treated as compliant if it holds at least one board meeting in each half of the calendar year, with at least 90 days between two meetings. This is the January to June meeting.',
  'founder',null,'primary',
  'Section 173(5). The halves are of the calendar year, not of your financial year. Dormant companies get the same relief. Confirm with your CA if you also rely on a start-up exemption.',
  'annual','{"fixed":{"day":30,"month":6}}',
  '{"any":[{"field":"is_small_company","is_true":true},{"field":"entity_type","in":["opc"]}]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000009','primary',null),
 ('MCA_BOARD_MEETING_H2','company_law','Hold a board meeting between July and December',
  'A small company or one person company is treated as compliant if it holds at least one board meeting in each half of the calendar year, with at least 90 days between two meetings. This is the July to December meeting.',
  'founder',null,'primary',
  'Section 173(5). The halves are of the calendar year, not of your financial year. Keep at least 90 days between your two meetings.',
  'annual','{"fixed":{"day":31,"month":12}}',
  '{"any":[{"field":"is_small_company","is_true":true},{"field":"entity_type","in":["opc"]}]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000009','primary',null)
on conflict do nothing;
commit;
