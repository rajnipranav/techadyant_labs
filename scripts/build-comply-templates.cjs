// Builds the starter Word templates for ComplyOS v2 into public/comply2-templates.
// Run: node scripts/build-comply-templates.cjs
const fs = require('fs'), path = require('path')
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType, LevelFormat, HeadingLevel, PageOrientation } = require('docx')
const OUT = path.join(__dirname, '..', 'public', 'comply2-templates')
const F = 'Arial'

const t = (text, o = {}) => new TextRun({ text, font: F, size: 22, ...o })
const p = (text, o = {}) => new Paragraph({ spacing: { after: 140, line: 300 }, alignment: o.align, children: Array.isArray(text) ? text : [t(text, o.run)] , ...(o.p || {}) })
const b = (text) => t(text, { bold: true })
let cur = 0
const h = (text) => { cur++; return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [t(text, { bold: true, size: 24 })] }) }
const title = (text) => new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, children: [t(text, { bold: true, size: 30 })] })
const num = (children) => new Paragraph({ numbering: { reference: 'n' + cur, level: 0 }, spacing: { after: 120, line: 300 }, children: Array.isArray(children) ? children : [t(children)] })
const bullet = (text) => new Paragraph({ numbering: { reference: 'bl', level: 0 }, spacing: { after: 80, line: 300 }, children: [t(text)] })
const note = (text) => new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [9026], rows: [new TableRow({ children: [new TableCell({
  width: { size: 9026, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: 'FFF4D6', color: 'auto' },
  margins: { top: 100, bottom: 100, left: 140, right: 140 }, children: [new Paragraph({ children: [t(text, { size: 19, italics: true })] })] })] })] })
const sp = () => new Paragraph({ spacing: { after: 120 }, children: [] })
const sign = (lines) => lines.map(l => new Paragraph({ spacing: { before: 320, after: 40 }, children: [t('______________________________')] }).constructor && [
  new Paragraph({ spacing: { before: 360, after: 40 }, children: [t('______________________________')] }),
  new Paragraph({ spacing: { after: 40 }, children: [t(l)] })]).flat()
const cell = (text, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA }, margins: { top: 60, bottom: 60, left: 80, right: 80 },
  shading: o.head ? { type: ShadingType.CLEAR, fill: 'E8EEF6', color: 'auto' } : undefined, children: [new Paragraph({ children: [t(text, { size: 19, bold: !!o.head })] })] })
const table = (cols, rows, head = true) => {
  const total = cols.reduce((a, c) => a + c, 0)
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: cols, rows: [
    ...(head ? [new TableRow({ tableHeader: true, children: rows[0].map((x, i) => cell(x, cols[i], { head: true })) })] : []),
    ...rows.slice(head ? 1 : 0).map(r => new TableRow({ children: r.map((x, i) => cell(x, cols[i])) }))] })
}
const NOTICE = 'Starter template from ComplyOS. Replace every [bracketed] part with your own details, delete what does not apply, and have your CA or CS read it before you sign. Do not put PAN, Aadhaar or bank account numbers in this document.'

async function save(name, children, landscape = false) {
  cur = 0
  const doc = new Document({
    styles: { default: { document: { run: { font: F, size: 22 } } }, paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: F, size: 30, bold: true }, paragraph: { spacing: { before: 0, after: 200 }, keepNext: true } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: F, size: 24, bold: true }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } }] },
    numbering: { config: [
      ...Array.from({ length: 10 }, (_, i) => ({ reference: 'n' + i, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] })),
      { reference: 'bl', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] }] },
    sections: [{ properties: { page: { size: landscape ? { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE } : { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1440, right: 1440 } } }, children }] })
  fs.writeFileSync(path.join(OUT, name), await Packer.toBuffer(doc))
}

const COMPANY = '[Company name] [CIN]'
const MEETING = [
  p([b('Company: '), t('[Company name]')]), p([b('CIN: '), t('[CIN]')]),
  p([b('Registered office: '), t('[Registered office address]')])]

;(async () => {
  await save('first-board-meeting-minutes.docx', [
    title('Minutes of the First Meeting of the Board of Directors'), note(NOTICE), sp(), ...MEETING,
    p([b('Held on: '), t('[date]  at  [time]  at  [venue or video link]')]),
    h('Directors present'), num('[Name of director 1], Chairman of the meeting'), num('[Name of director 2]'),
    p('The Chairman confirmed that the first board meeting is being held within 30 days of incorporation as required by section 173(1) of the Companies Act, 2013, and that a quorum was present.'),
    h('Business'),
    num([b('Chairman. '), t('RESOLVED THAT [Name] be and is hereby appointed Chairman of this meeting.')]),
    num([b('Certificate of incorporation. '), t('The certificate of incorporation dated [date of incorporation], the Memorandum and the Articles of Association were placed before the Board and noted.')]),
    num([b('Registered office. '), t('The registered office of the company is noted to be at [address].')]),
    num([b('Disclosures. '), t('Each director\'s disclosure of interest and declaration of non-disqualification was tabled and noted. [List the documents received.]')]),
    num([b('First auditor. '), t('RESOLVED THAT [Name of CA / firm], Chartered Accountants, [firm registration number], be appointed first auditor of the company under section 139(6) of the Companies Act, 2013 to hold office until the conclusion of the first annual general meeting, on a remuneration of [amount], subject to receipt of their written consent and eligibility certificate.')]),
    num([b('Bank account. '), t('RESOLVED THAT the company open a bank account with [bank name], and [Name(s)] be authorised to operate it as per the bank\'s mandate.')]),
    num([b('Commencement of business. '), t('RESOLVED THAT [Name of director] be authorised to sign and file Form INC-20A (declaration of commencement of business) on behalf of the company, after verification by a practising professional.')]),
    num([b('Financial year. '), t('The financial year of the company is noted to end on [31 March].')]),
    num([b('Any other business. '), t('[Add other items, or write "None".]')]),
    p('There being no other business, the meeting ended at [time] with a vote of thanks to the Chair.'),
    ...sign(['Chairman', 'Date: [date]    Place: [place]'])])

  await save('first-auditor-resolution.docx', [
    title('Board Resolution: Appointment of First Auditor'), note(NOTICE), sp(), ...MEETING,
    p('Extract of a resolution passed at the meeting of the Board of Directors held on [date].'),
    p([b('RESOLVED THAT '), t('pursuant to section 139(6) of the Companies Act, 2013 and the rules made under it, [Name of CA / firm], Chartered Accountants, [firm registration number], having consented to act and having confirmed in writing that they satisfy the eligibility conditions, be and are hereby appointed the first auditor of the company, to hold office from the date of this resolution until the conclusion of the first annual general meeting of the company, on a remuneration of [amount] plus applicable taxes and reimbursement of out-of-pocket expenses.')]),
    p([b('RESOLVED FURTHER THAT '), t('[Name of director] be authorised to issue the letter of appointment, to file Form ADT-1 with the Registrar of Companies if it is required, and to do everything else needed to give effect to this resolution.')]),
    note('The Board appoints the first auditor within 30 days of incorporation (section 139(6)). If it does not, the members appoint one at an extraordinary meeting within the next 90 days. Whether ADT-1 is required for a board-appointed first auditor is unsettled; ask your CA.'),
    ...sign(['Director', 'Date: [date]    Place: [place]'])])

  await save('auditor-consent-request.docx', [
    title('Letter Requesting Consent to Act as Auditor'), note(NOTICE), sp(),
    p('[Company letterhead]'), p('Date: [date]'),
    p('To,'), p('[Name of CA / firm]'), p('[Address]'),
    p([b('Subject: Proposed appointment as first auditor of '), t('[Company name]')]),
    p('Dear Sir or Madam,'),
    p('The Board of Directors of [Company name] (CIN [CIN]) proposes to appoint you as the first statutory auditor of the company under section 139(6) of the Companies Act, 2013, to hold office until the conclusion of the first annual general meeting, on a remuneration of [amount].'),
    p('Please send us:'),
    bullet('your written consent to act as auditor;'),
    bullet('a certificate that you are eligible and not disqualified under the Act and the Audit and Auditors Rules, and that your appointment is within the limits on the number of audits;'),
    bullet('your firm registration number and membership number.'),
    p('The Board will pass the appointment resolution once we receive these. Please reply by [date].'),
    p('Yours faithfully,'), ...sign(['[Name], Director', '[Company name]'])])

  await save('director-disclosure-checklist.docx', [
    title('Director Disclosures: Checklist and Covering Note'), note(NOTICE), sp(), ...MEETING,
    p('The company needs these papers from each director, to be tabled at the first board meeting and kept with the company\'s records. Use the official forms or formats; this sheet only tracks that each has been received.'),
    table([2600, 2200, 1400, 1400, 1426], [
      ['Director', 'Paper', 'Received (date)', 'Tabled at board (date)', 'Notes'],
      ['[Director 1]', 'Declaration that the director is not disqualified', '', '', ''],
      ['[Director 1]', 'Disclosure of interest in other firms and companies', '', '', ''],
      ['[Director 2]', 'Declaration that the director is not disqualified', '', '', ''],
      ['[Director 2]', 'Disclosure of interest in other firms and companies', '', '', '']]),
    sp(), h('Covering note to each director'),
    p('Dear [Director],'),
    p('Please send the company your declaration of non-disqualification and your disclosure of interest in other entities before the first board meeting on [date]. You must also tell the company about any later change in your interests. Please do not send identity numbers or documents with this note; the company only needs the signed declarations.'),
    p('Regards,'), ...sign(['[Name], Director / Company Secretary'])])

  await save('inc20a-board-resolution.docx', [
    title('Board Resolution: Declaration of Commencement of Business (INC-20A)'), note(NOTICE), sp(), ...MEETING,
    p([b('RESOLVED THAT '), t('pursuant to section 10A of the Companies Act, 2013, [Name of director], Director (DIN [DIN]), be and is hereby authorised to sign Form INC-20A digitally and file it with the Registrar of Companies, declaring that every subscriber to the Memorandum has paid the value of the shares agreed to be taken by them on the date of the declaration.')]),
    p([b('RESOLVED FURTHER THAT '), t('[Name of practising CA / CS / CMA] be engaged to verify the contents of the form, as required by Rule 23A of the Companies (Incorporation) Rules, 2014.')]),
    h('Before you file: have these ready'),
    bullet('The registered office address is already verified on MCA records.'),
    bullet('A photograph of the registered office, showing the building outside and inside, with at least one director or key managerial person.'),
    bullet('For each subscriber: the number of shares and the amount paid.'),
    bullet('Approval of any sector regulator, such as the RBI or SEBI, if your business needs one.'),
    note('INC-20A is due within 180 days of incorporation and cannot be resubmitted once filed. Until it is filed the company cannot start business or exercise borrowing powers. A practising professional must verify it.'),
    ...sign(['Director', 'Date: [date]    Place: [place]'])])

  await save('agm-notice.docx', [
    title('Notice of Annual General Meeting'), note(NOTICE), sp(),
    p([b('[Company name]')], { align: AlignmentType.CENTER }), p('CIN: [CIN]   Registered office: [address]', { align: AlignmentType.CENTER }),
    p([b('NOTICE '), t('is hereby given that the [first / number] Annual General Meeting of the members of [Company name] will be held on [day, date] at [time] at [venue or video link] to transact the following business.')]),
    h('Ordinary business'),
    num('To receive, consider and adopt the audited financial statements of the company for the year ended [31 March 20XX], together with the reports of the Board of Directors and the Auditor.'),
    num('To appoint a director in place of [Name], who retires by rotation and, being eligible, offers himself or herself for re-appointment. [Delete if not applicable.]'),
    num('To appoint [Name of CA / firm] as statutory auditor of the company to hold office from the conclusion of this meeting until the conclusion of the [number] annual general meeting, and to fix their remuneration.'),
    h('Special business'), p('[Add any special business here, with an explanatory statement for each item, or write "None".]'),
    note('Members must get the notice in the period the Act requires before the meeting (section 101); confirm the number of clear days with your CA or CS. The first AGM is due within 9 months of the end of the first financial year (section 96). Attach the audited accounts and the Board\'s report.'),
    p('By order of the Board of Directors'), ...sign(['[Name], Director', 'Date: [date]    Place: [place]'])])

  await save('agm-minutes.docx', [
    title('Minutes of the Annual General Meeting'), note(NOTICE), sp(), ...MEETING,
    p([b('Held on: '), t('[date] at [time] at [venue or video link]')]),
    p([b('Members present: '), t('[number] members present in person or by proxy. Quorum was present. [Name] took the Chair.')]),
    p('The Chairman called the meeting to order. The notice convening the meeting, the audited financial statements, the Directors\' report and the Auditor\'s report were taken as read.'),
    h('Resolutions'),
    num([b('Financial statements. '), t('Passed as an ordinary resolution: the audited financial statements for the year ended [31 March 20XX] were adopted. [For: ___  Against: ___]')]),
    num([b('Auditor. '), t('Passed as an ordinary resolution: [Name of CA / firm] were appointed statutory auditor until the conclusion of the [number] annual general meeting, on a remuneration of [amount].')]),
    num([b('Other items. '), t('[Record each item and how it was passed, or write "None".]')]),
    p('The meeting ended at [time] with a vote of thanks to the Chair.'),
    note('Record the AGM date in ComplyOS once the meeting is held. The annual return and the financial statements are due a set number of days after it.'),
    ...sign(['Chairman', 'Date: [date]    Place: [place]'])])

  await save('tds-register.docx', [
    title('TDS Deduction and Deposit Register'), note(NOTICE + ' Write only the payee\'s name here; keep PANs in your accounting system.'), sp(),
    p([b('Company: '), t('[Company name]    '), b('Financial year: '), t('[20XX-XX]')]),
    table([700, 1300, 1900, 1500, 1300, 1300, 1400, 1700], [
      ['No.', 'Date deducted', 'Payee name', 'Nature of payment', 'Amount paid', 'TDS deducted', 'Date deposited', 'Challan reference'],
      ...Array.from({ length: 12 }, (_, i) => [String(i + 1), '', '', '', '', '', '', ''])]),
    sp(), p('Deposit what you deduct by the 7th of the next month. For March, the date is 30 April. Record the date of your first deduction in ComplyOS so the monthly dates start from the right month.')
  ], true)
  console.log(fs.readdirSync(OUT))
})()
