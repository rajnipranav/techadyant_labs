-- ComplyOS v2: "Who must do it" four-level labels and rule corrections.
-- PREPARED FOR REVIEW. NOT APPLIED. Applying this to production needs the owner's explicit yes.
-- Touches only objects ComplyOS v2 created (cv2_rules, cv2_rule_sources). All new rows stay 'draft'.
--
-- Levels
--   founder                    A  you alone
--   founder_pro_certifies      B  you file, a practising CA/CS/CMA certifies the form
--   founder_with_professional  C  you act, a professional must take part (e.g. the auditor)
--   professional_only          D  only a professional can do it

begin;

-- 1. New label set. Existing values are migrated first, then the constraint is replaced.
alter table cv2_rules drop constraint cv2_rules_who_does_check;
update cv2_rules set who_does = 'founder_pro_certifies' where who_does = 'founder_signed';
update cv2_rules set who_does = 'professional_only'      where who_does = 'professional';
alter table cv2_rules add constraint cv2_rules_who_does_check
  check (who_does in ('founder','founder_pro_certifies','founder_with_professional','professional_only'));

-- 2. Extra columns: a different label for small companies, plus why we say so.
alter table cv2_rules add column if not exists who_does_small text
  check (who_does_small is null or who_does_small in ('founder','founder_pro_certifies','founder_with_professional','professional_only'));
alter table cv2_rules add column if not exists who_basis text;
alter table cv2_rules add column if not exists who_confidence text
  check (who_confidence is null or who_confidence in ('primary','secondary','unverified'));

-- 3. New sources.
insert into cv2_rule_sources (id, title, issuer, doc_ref, url, published_on, confidence, checked_on, checked_by) values
 ('00000000-0000-0000-0000-000000000006','INC-20A: section 10A(1)(a) and Rule 23A, Incorporation Rules (MCA instruction kit)','MCA','Companies Act 2013 s.10A; Incorporation Rules 2014 r.23A',null,null,'primary','2026-12-14','claude-draft'),
 ('00000000-0000-0000-0000-000000000007','Companies Act 2013, section 96 (annual general meeting)','MCA','Companies Act 2013 s.96','https://www.incometaxindia.gov.in',null,'secondary','2026-12-14','claude-draft'),
 ('00000000-0000-0000-0000-000000000008','Registration Offices and Fees Rules 2014, Rule 8(12) (pre-certification) - official wording not yet seen','MCA','Registration Offices and Fees Rules 2014 r.8(12)',null,null,'unverified','2026-12-14','claude-draft')
on conflict (id) do nothing;

-- 4. Corrections to the 10 seeded rules.
update cv2_rules set who_does='founder_with_professional', who_confidence='secondary',
  who_basis='The board appoints, but the auditor must be a chartered accountant or CA firm who gives a consent and eligibility certificate.'
  where code='MCA_FIRST_AUDITOR';

update cv2_rules set who_does='founder_pro_certifies', who_does_small='founder', who_confidence='unverified',
  who_basis='Sources disagree on whether ADT-1 is now needed for a board-appointed first auditor, and whether pre-certification applies to small companies. Check with your CA.'
  where code='MCA_ADT1_FIRST_AUDITOR';

update cv2_rules set who_does='founder_pro_certifies', who_confidence='primary', confidence='primary',
  source_id='00000000-0000-0000-0000-000000000006',
  who_basis='A practising CS, CA or CMA must verify the form (Rule 23A). A director files it within 180 days. You also need a verified registered office and an office photo.'
  where code='MCA_INC20A';

update cv2_rules set
  due_rule='{"anchor":"fy_end","add":{"months":6},"first_add":{"months":9}}',
  source_id='00000000-0000-0000-0000-000000000007', who_confidence='secondary',
  who_basis='Section 96: the first AGM can be held within 9 months of the first year end, later ones within 6 months. One person companies are exempt.'
  where code='MCA_AGM';

update cv2_rules set who_does='founder_with_professional', who_confidence='secondary',
  who_basis='AOC-4 needs accounts that your auditor has audited and signed.'
  where code='MCA_AOC4';

update cv2_rules set who_does='founder_pro_certifies', who_confidence='secondary',
  who_basis='Companies that are not small file MGT-7. A practising CS must certify it (MGT-8) only when paid-up capital is Rs 10 crore or more, or turnover Rs 50 crore or more.'
  where code='MCA_MGT7';

update cv2_rules set recurrence='once',
  due_rule='{"anchor":"incorporation_fy_end","add":{"months":39}}',
  who_does='founder', who_confidence='secondary',
  who_basis='Director KYC is now filed once every third financial year by 30 June, plus an update within 30 days of a change of mobile, email or address. No professional is needed.'
  where code='MCA_DIR3_KYC';

update cv2_rules set who_does='founder', who_confidence='primary' where code in ('MCA_FIRST_BOARD_MEETING','TDS_DEPOSIT_MONTHLY');
update cv2_rules set who_does='founder', who_confidence='unverified' where code='FEMA_FLA';

-- 5. New draft rules.
insert into cv2_rules
 (code, area, title, plain_summary, who_does, who_confidence, who_basis, recurrence, due_rule, applies_when, governing_law, effective_from, source_id, confidence, form_name)
values
 ('MCA_MGT7A','company_law','File your annual return (small company or one person company)',
  'Small companies and one person companies file the shorter annual return MGT-7A with the Registrar after the AGM. No professional certificate is needed.',
  'founder','secondary','Small companies and OPCs file MGT-7A. The MGT-8 certificate applies only above the size limits.',
  'annual','{"anchor":"event:agm_held","add":{"days":60}}',
  '{"all":[{"field":"is_small_company","is_true":true}]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000003','secondary','MGT-7A'),
 ('MCA_STATUTORY_AUDIT','company_law','Get your yearly accounts audited',
  'Every company must have its accounts audited by a practising chartered accountant. We cannot give a date yet, so record the day the audit report is signed.',
  'professional_only','unverified','Only a chartered accountant or firm can audit. Rule marked unverified until the dates are checked.',
  'annual','{"anchor":"event:audit_completed","add":{"days":0}}',
  '{"all":[]}',
  'companies_act_2013','2013-04-01','00000000-0000-0000-0000-000000000001','unverified',null)
on conflict do nothing;

commit;
