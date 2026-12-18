-- ComplyOS v2: sync the rule library with the document registry (D:\techadyant\Compliance\docs\reference\REGISTRY.md).
-- APPLIED to production on 2026-12-18 as migration comply_v2_registry_sync, on the owner's explicit yes (begin/commit omitted in the applied copy).
-- Touches only objects ComplyOS v2 created (cv2_rules, cv2_rule_sources, cv2_events check constraint).
-- All new rules are 'draft'. No penalty amounts anywhere. Nothing here files anything for the company.
--
-- Principle: a source is 'primary' only when the official MCA text is HELD in the reference folder.
-- Rules that rest on web pages or summaries stay secondary or unverified (the app shows amber "check with your CA").

begin;

-- 1. Sources: fix the wrong links, upgrade where the official text is held, downgrade where it is not.
update cv2_rule_sources set url = null where id = '00000000-0000-0000-0000-000000000007';  -- was an Income Tax site
update cv2_rule_sources set
  title = 'Companies Act 2013, section 96 (annual general meeting)',
  doc_ref = 'Companies Act 2013 s.96, as amended to 1 Apr 2021 (MCA PDF, held)',
  confidence = 'primary', checked_on = '2026-12-18', checked_by = 'claude-draft'
  where id = '00000000-0000-0000-0000-000000000007';

update cv2_rule_sources set
  title = 'Small company: Act s.2(85), Rule 2(1)(t) and G.S.R. 880(E) of 1 Dec 2025 (Rs 10 crore / Rs 100 crore)',
  doc_ref = 'Companies Act 2013 s.2(85); Specification of Definitions Rules r.2(1)(t); G.S.R. 880(E)',
  confidence = 'primary', checked_on = '2026-12-18', checked_by = 'claude-draft'
  where id = '00000000-0000-0000-0000-000000000003';

update cv2_rule_sources set url = null, checked_on = '2026-12-18',
  title = 'Companies Act 2013 (general reference; used only by rules not yet tied to a specific section)'
  where id = '00000000-0000-0000-0000-000000000001';

update cv2_rule_sources set
  title = 'RBI FLA return FAQ (updated 1 Jul 2026). The FAQ says the notification prevails, so this is secondary.',
  doc_ref = 'FEMA Notification 395/2019-RB; A.P. (DIR Series) Circular 45 of 2011 and 16 of 2022 (texts not yet held)',
  url = 'https://www.rbi.org.in/Scripts/FS_FAQs.aspx?Id=95',
  confidence = 'secondary', checked_on = '2026-12-18', checked_by = 'claude-draft'
  where id = '00000000-0000-0000-0000-000000000004';

update cv2_rule_sources set
  title = 'TDS under the Income-tax Act 2025: section 393 and Rule 218 (e-filing portal FAQ read; official text not yet held)',
  doc_ref = 'Income-tax Act 2025 s.392-394; Income-tax Rules 2026 r.218',
  confidence = 'secondary', checked_on = '2026-12-18', checked_by = 'claude-draft'
  where id = '00000000-0000-0000-0000-000000000005';

insert into cv2_rule_sources (id, title, issuer, doc_ref, url, published_on, confidence, checked_on, checked_by) values
 ('00000000-0000-0000-0000-000000000009','Companies Act 2013 as amended up to 1 Apr 2021 (sections 2(85), 10A, 12, 92, 101, 137, 139, 173). Later amendments are not covered.','MCA','Companies Act 2013 (to 01.04.2021)',null,null,'primary','2026-12-18','claude-draft'),
 ('00000000-0000-0000-0000-000000000010','Audit and Auditors Rules rules 3 and 4; G.S.R. 359(E) of 30 May 2025 (revised ADT-1 with a first-auditor option)','MCA','Companies (Audit and Auditors) Rules 2014 r.3, r.4; G.S.R. 359(E)',null,'2025-05-30','primary','2026-12-18','claude-draft'),
 ('00000000-0000-0000-0000-000000000011','Management and Administration Rules rules 11, 12, 20 (annual return form, signing, e-voting)','MCA','Companies (Management and Administration) Rules 2014 r.11, r.12, r.20',null,null,'primary','2026-12-18','claude-draft'),
 ('00000000-0000-0000-0000-000000000012','Accounts Rules rule 12 with Act s.137(1) (filing financial statements, AOC-4)','MCA','Companies (Accounts) Rules 2014 r.12; Act s.137(1)',null,null,'primary','2026-12-18','claude-draft'),
 ('00000000-0000-0000-0000-000000000013','Board Meetings Rules rule 3 (meetings through video conferencing)','MCA','Companies (Meetings of Board and its Powers) Rules 2014 r.3',null,null,'primary','2026-12-18','claude-draft'),
 ('00000000-0000-0000-0000-000000000014','Directors KYC: Appointment and Qualification of Directors Rules rule 12A (scanned from the MCA rules e-book)','MCA','Companies (Appointment and Qualification of Directors) Rules 2014 r.12A',null,null,'primary','2026-12-18','claude-draft')
on conflict (id) do nothing;

-- 2. Re-point existing rules to the specific held sources.
update cv2_rules set source_id='00000000-0000-0000-0000-000000000009', confidence='primary',
  plain_summary = 'Hold the first board meeting within 30 days of incorporation, with at least 7 days'' notice. Later: at least four meetings a year, no more than 120 days apart.'
  where code='MCA_FIRST_BOARD_MEETING';

update cv2_rules set source_id='00000000-0000-0000-0000-000000000009', confidence='primary'
  where code='MCA_FIRST_AUDITOR';

update cv2_rules set source_id='00000000-0000-0000-0000-000000000007', confidence='primary',
  plain_summary = 'The first AGM is due within 9 months of the end of the first financial year; later ones within 6 months, and no more than 15 months apart. One-person companies do not need one.'
  where code='MCA_AGM';

update cv2_rules set source_id='00000000-0000-0000-0000-000000000012', confidence='primary'
  where code='MCA_AOC4';

update cv2_rules set source_id='00000000-0000-0000-0000-000000000011', confidence='primary'
  where code in ('MCA_MGT7','MCA_MGT7A');

-- DIR-3 KYC: the 30 June / every third consecutive year wording is now read from rule 12A itself.
-- Which year starts the cycle for a new director is NOT stated, so the date stays an inference: keep amber.
update cv2_rules set source_id='00000000-0000-0000-0000-000000000014', confidence='secondary', who_confidence='primary',
  who_basis='Rule 12A: each director files DIR-3 KYC Web by 30 June after every third consecutive financial year. Nothing we hold says which year starts the cycle for a new director, so check the date with your CA.'
  where code='MCA_DIR3_KYC';

-- First-auditor ADT-1: the revised form has a first-auditor option, but no deadline for that case is stated anywhere we hold.
update cv2_rules set source_id='00000000-0000-0000-0000-000000000010', confidence='unverified',
  who_basis='The revised ADT-1 form has a "first auditor appointed by the Board" option, so the form is expected. No deadline for the first auditor is stated in the rules we hold; 15 days from appointment is our assumption. Ask your CA.',
  plain_summary='File ADT-1 after the Board appoints the first auditor. We assume 15 days from the appointment; confirm with your CA.'
  where code='MCA_ADT1_FIRST_AUDITOR';

-- TDS and FLA: downgrade to match what is actually held (summaries of web pages, not the official text).
update cv2_rules set confidence='secondary', who_confidence='secondary' where code='TDS_DEPOSIT_MONTHLY';
update cv2_rules set confidence='secondary' where code='FEMA_FLA';

-- 3. New event type so the app can start the 30-day clock for a director's contact change (rule 12A(2)).
alter table cv2_events drop constraint cv2_events_event_type_check;
alter table cv2_events add constraint cv2_events_event_type_check
  check (event_type in ('agm_held','board_meeting_held','auditor_appointed','shares_allotted','foreign_funds_received',
    'share_transfer_non_resident','address_changed','director_changed','commenced_business','other','director_contact_changed'));

-- 4. New draft rules.
insert into cv2_rules
 (code, area, title, plain_summary, who_does, who_does_small, who_confidence, who_basis, recurrence, due_rule, applies_when, governing_law, effective_from, source_id, confidence, form_name)
values
 ('MCA_ADT1_AGM_AUDITOR','company_law','Tell the Registrar about the auditor your members appointed at the AGM (ADT-1)',
  'When your members appoint an auditor at an AGM (your first AGM, and again at the end of each term), file ADT-1 within 15 days of that meeting. The date starts when you record the AGM.',
  'founder_pro_certifies','founder','primary',
  'Section 139(1), fourth proviso: notify the auditor and file the notice with the Registrar within 15 days of the meeting. ADT-1 is on the pre-certified list in Rule 8(12), which does not apply to small companies. The app records only your first AGM, so for later terms add the AGM date yourself.',
  'once','{"anchor":"event:agm_held","add":{"days":15}}',
  '{"all":[{"in":["private_limited","public","section8","nidhi","producer"],"field":"entity_type"}]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000010','secondary','ADT-1'),

 ('MCA_REG_OFFICE_VERIFY','company_law','Verify your registered office (INC-22)',
  'Within 30 days of incorporation the company must give the Registrar verification of its registered office. INC-20A later also needs the office to be verified.',
  'founder_pro_certifies','founder','primary',
  'Section 12(2) and section 10A(1)(b). INC-22 is on the pre-certified list in Rule 8(12), which does not apply to small companies. A draft MCA notice of 8 Apr 2026 may merge INC-22 into another form, so check the current form before filing.',
  'once','{"anchor":"incorporation_date","add":{"days":30}}',
  '{"all":[{"in":["private_limited","opc","public","section8"],"field":"entity_type"}]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000009','secondary','INC-22'),

 ('MCA_DIR3_KYC_CONTACT_CHANGE','company_law','Report a change in a director''s mobile, email or address (DIR-3 KYC Web)',
  'If a director''s personal mobile number, email or home address changes, the director files DIR-3 KYC Web within 30 days of the change. Record only the date of the change here, never the details.',
  'founder',null,'primary',
  'Rule 12A(2): the director submits DIR-3 KYC Web within 30 days of the change, with the fee under the Registration Offices and Fees Rules.',
  'event','{"anchor":"event:director_contact_changed","add":{"days":30}}',
  '{"all":[{"in":["private_limited","opc","public","section8"],"field":"entity_type"}]}',
  'companies_act_2013','2018-07-05','00000000-0000-0000-0000-000000000014','primary','DIR-3 KYC Web')
on conflict do nothing;

commit;

-- NOT in this batch (needs a small code change first, to be added on the feature branch with tests):
--   * Board meeting frequency (s.173: four a year, at most 120 days apart; small, OPC and dormant companies:
--     one in each half-year, at least 90 days apart). The engine has no "latest event" or half-year form yet.
