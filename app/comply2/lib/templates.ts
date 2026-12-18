// Starter Word templates. The files live in public/comply2-templates and are built by
// scripts/build-comply-templates.cjs. We host our own blank templates only; users' documents are never stored.
export type Template = { file: string; title: string; about: string; basedOn: string }
export const TEMPLATES: Record<string, Template> = {
  board_minutes: { file: 'first-board-meeting-minutes.docx', title: 'First board meeting minutes', about: 'Agenda and resolutions for the first board meeting.', basedOn: 'Companies Act 2013 section 173; Secretarial Standard SS-1 (Annexure B); Board Meetings Rules rule 3 (video attendance).' },
  auditor_resolution: { file: 'first-auditor-resolution.docx', title: 'First auditor appointment resolution', about: 'Board resolution appointing the first auditor.', basedOn: 'Companies Act 2013 section 139(1) and (6); Audit and Auditors Rules rules 3 and 4.' },
  auditor_letter: { file: 'auditor-consent-request.docx', title: 'Letter asking the auditor for consent', about: 'Asks the CA for a consent and eligibility certificate.', basedOn: 'Audit and Auditors Rules rule 4(1); Companies Act 2013 section 141.' },
  disclosures: { file: 'director-disclosure-checklist.docx', title: 'Director disclosures checklist', about: 'Tracks each director\'s declarations, with a covering note.', basedOn: 'Secretarial Standard SS-1 and the Companies Act 2013 (read both for what each director must declare).' },
  inc20a: { file: 'inc20a-board-resolution.docx', title: 'INC-20A board resolution', about: 'Authorises a director to file the commencement declaration, with a prepare-before-filing list.', basedOn: 'Companies Act 2013 section 10A; Incorporation Rules 2014 rule 23A; the MCA INC-20A form and instruction kit.' },
  agm_notice: { file: 'agm-notice.docx', title: 'AGM notice', about: 'Notice convening the annual general meeting.', basedOn: 'Companies Act 2013 sections 96, 101 and 139; Secretarial Standard SS-2; Audit and Auditors Rules rule 3; Management and Administration Rules rule 20.' },
  agm_minutes: { file: 'agm-minutes.docx', title: 'AGM minutes', about: 'Minutes and resolutions of the annual general meeting.', basedOn: 'Companies Act 2013 sections 96 and 139; Secretarial Standard SS-2; Management and Administration Rules rule 20.' },
  tds_register: { file: 'tds-register.docx', title: 'TDS deduction and deposit register', about: 'A simple register of what you deduct and deposit.', basedOn: 'Income-tax Act 2025 section 393 and Income-tax Rules 2026 rule 218, read from the Income Tax e-filing FAQ. The official text is not yet checked, so confirm with your CA.' },
}
export const templateUrl = (key: string) => `/comply2-templates/${TEMPLATES[key].file}`

/** Which templates help with which rule. Keyed by rule code. */
export const RULE_TEMPLATES: Record<string, string[]> = {
  MCA_FIRST_BOARD_MEETING: ['board_minutes', 'disclosures'],
  MCA_FIRST_AUDITOR: ['auditor_letter', 'auditor_resolution'],
  MCA_ADT1_FIRST_AUDITOR: ['auditor_resolution'],
  MCA_INC20A: ['inc20a'],
  MCA_AGM: ['agm_notice', 'agm_minutes'],
  MCA_AOC4: ['agm_minutes'],
  TDS_DEPOSIT_MONTHLY: ['tds_register'],
}

/** The first-year guide, in time order. `rule` links a step to a live rule so its date comes from the engine. */
export type Step = { when: string; title: string; why: string; rule?: string; templates: string[]; basedOn?: string }
export const FIRST_YEAR: Step[] = [
  { when: 'Within 30 days of incorporation', title: 'Hold your first board meeting', rule: 'MCA_FIRST_BOARD_MEETING', templates: ['board_minutes', 'disclosures'], basedOn: 'Companies Act 2013 section 173; Secretarial Standard SS-1; Board Meetings Rules rule 3.',
    why: 'The directors must meet within 30 days. This is where you appoint the auditor, note each director\'s disclosures and authorise a bank account. You can run it yourselves.' },
  { when: 'Within 30 days of incorporation', title: 'Appoint your first auditor', rule: 'MCA_FIRST_AUDITOR', templates: ['auditor_letter', 'auditor_resolution'], basedOn: 'Companies Act 2013 sections 139(1), 139(6) and 141; Audit and Auditors Rules rules 3 and 4.',
    why: 'The board appoints a practising chartered accountant. If the board misses the 30 days, the members can appoint one at an extraordinary meeting within the next 90 days.' },
  { when: 'Soon after the auditor is appointed', title: 'Tell the Registrar about the auditor (ADT-1)', rule: 'MCA_ADT1_FIRST_AUDITOR', templates: ['auditor_resolution'], basedOn: 'Companies Act 2013 section 139(1); Audit and Auditors Rules rule 4; the revised ADT-1 form (G.S.R. 359(E), 2025). No deadline for the first auditor is stated.',
    why: 'The revised ADT-1 form has a first-auditor option, so the form is expected. No deadline for the first auditor is stated in the rules we hold; we assume 15 days. Ask your CA. It is marked unverified.' },
  { when: 'Within 180 days of incorporation', title: 'File the commencement declaration (INC-20A)', rule: 'MCA_INC20A', templates: ['inc20a'], basedOn: 'Companies Act 2013 section 10A; Incorporation Rules 2014 rule 23A; the MCA INC-20A form and instruction kit.',
    why: 'Until this is filed the company cannot start business or borrow. A director signs it, but a practising CA, CS or cost accountant must verify it. This is the one first-year task you cannot finish alone.' },
  { when: 'When you first deduct tax', title: 'Start depositing TDS', rule: 'TDS_DEPOSIT_MONTHLY', templates: ['tds_register'], basedOn: 'Income-tax Act 2025 section 393 and Income-tax Rules 2026 rule 218, read from the Income Tax e-filing FAQ. The official text is not yet checked, so confirm with your CA.',
    why: 'TDS only applies once you deduct it. Record the date of your first deduction and ComplyOS starts the monthly dates from that month.' },
  { when: 'Within 9 months of your first year end', title: 'Hold your first annual general meeting', rule: 'MCA_AGM', templates: ['agm_notice', 'agm_minutes'], basedOn: 'Companies Act 2013 sections 96, 101 and 139; Secretarial Standard SS-2; Audit and Auditors Rules rule 3; Management and Administration Rules rule 20.',
    why: 'Your first AGM can be held up to 9 months after your first financial year ends. Later ones are due within 6 months.' },
  { when: 'Around your first year end', title: 'Get your accounts audited', rule: 'MCA_STATUTORY_AUDIT', templates: [], basedOn: 'Not yet tied to a specific provision. Unverified, so ask your CA.',
    why: 'Only a chartered accountant can audit. Record the date the audit report is signed.' },
]
