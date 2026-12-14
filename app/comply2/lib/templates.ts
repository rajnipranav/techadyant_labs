// Starter Word templates. The files live in public/comply2-templates and are built by
// scripts/build-comply-templates.cjs. We host our own blank templates only; users' documents are never stored.
export type Template = { file: string; title: string; about: string }
export const TEMPLATES: Record<string, Template> = {
  board_minutes: { file: 'first-board-meeting-minutes.docx', title: 'First board meeting minutes', about: 'Agenda and resolutions for the first board meeting.' },
  auditor_resolution: { file: 'first-auditor-resolution.docx', title: 'First auditor appointment resolution', about: 'Board resolution appointing the first auditor.' },
  auditor_letter: { file: 'auditor-consent-request.docx', title: 'Letter asking the auditor for consent', about: 'Asks the CA for a consent and eligibility certificate.' },
  disclosures: { file: 'director-disclosure-checklist.docx', title: 'Director disclosures checklist', about: 'Tracks each director\'s declarations, with a covering note.' },
  inc20a: { file: 'inc20a-board-resolution.docx', title: 'INC-20A board resolution', about: 'Authorises a director to file the commencement declaration, with a prepare-before-filing list.' },
  agm_notice: { file: 'agm-notice.docx', title: 'AGM notice', about: 'Notice convening the annual general meeting.' },
  agm_minutes: { file: 'agm-minutes.docx', title: 'AGM minutes', about: 'Minutes and resolutions of the annual general meeting.' },
  tds_register: { file: 'tds-register.docx', title: 'TDS deduction and deposit register', about: 'A simple register of what you deduct and deposit.' },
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
export type Step = { when: string; title: string; why: string; rule?: string; templates: string[] }
export const FIRST_YEAR: Step[] = [
  { when: 'Within 30 days of incorporation', title: 'Hold your first board meeting', rule: 'MCA_FIRST_BOARD_MEETING', templates: ['board_minutes', 'disclosures'],
    why: 'The directors must meet within 30 days. This is where you appoint the auditor, note each director\'s disclosures and authorise a bank account. You can run it yourselves.' },
  { when: 'Within 30 days of incorporation', title: 'Appoint your first auditor', rule: 'MCA_FIRST_AUDITOR', templates: ['auditor_letter', 'auditor_resolution'],
    why: 'The board appoints a practising chartered accountant. If the board misses the 30 days, the members can appoint one at an extraordinary meeting within the next 90 days.' },
  { when: 'Soon after the auditor is appointed', title: 'Tell the Registrar about the auditor (ADT-1)', rule: 'MCA_ADT1_FIRST_AUDITOR', templates: ['auditor_resolution'],
    why: 'Sources disagree on whether this is needed for a first auditor. Filing is the careful choice; ask your CA. It is marked unverified.' },
  { when: 'Within 180 days of incorporation', title: 'File the commencement declaration (INC-20A)', rule: 'MCA_INC20A', templates: ['inc20a'],
    why: 'Until this is filed the company cannot start business or borrow. A director signs it, but a practising CA, CS or cost accountant must verify it. This is the one first-year task you cannot finish alone.' },
  { when: 'When you first deduct tax', title: 'Start depositing TDS', rule: 'TDS_DEPOSIT_MONTHLY', templates: ['tds_register'],
    why: 'TDS only applies once you deduct it. Record the date of your first deduction and ComplyOS starts the monthly dates from that month.' },
  { when: 'Within 9 months of your first year end', title: 'Hold your first annual general meeting', rule: 'MCA_AGM', templates: ['agm_notice', 'agm_minutes'],
    why: 'Your first AGM can be held up to 9 months after your first financial year ends. Later ones are due within 6 months.' },
  { when: 'Around your first year end', title: 'Get your accounts audited', rule: 'MCA_STATUTORY_AUDIT', templates: [],
    why: 'Only a chartered accountant can audit. Record the date the audit report is signed.' },
]
