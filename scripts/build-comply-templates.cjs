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
    p([b('Meeting number: '), t('1 (first meeting of the Board)')]),
    p([b('Held on: '), t('[day, date] at [time] at [venue or video link]')]),
    p([b('Notice: '), t('[State how and when notice and the agenda were given to every director.]')]),
    h('Directors present'), num('[Name of director 1], in the Chair  ([in person / by video])'), num('[Name of director 2]  ([in person / by video])'),
    p([b('In attendance: '), t('[Company Secretary, if any]    '), b('Invitees: '), t('[names and capacity, or "None"]')]),
    p([b('Directors joining by video or audio-visual means: '), t('[None, or for each such director record, at the roll call at the start: name; the location he or she is joining from; that he or she has received the agenda and all papers; and that no one else is attending or has access to the proceedings at that location.]')]),
    p([b('Leave of absence: '), t('[names of directors who asked for and were granted leave, or "None"]')]),
    p('The Chairman confirmed that the first board meeting is being held within 30 days of incorporation as required by section 173(1) of the Companies Act, 2013, and that a quorum was present throughout.'),
    h('Business'),
    num([b('Chairman of the meeting. '), t('RESOLVED THAT [Name] be and is hereby appointed Chairman of this meeting.')]),
    num([b('Certificate of incorporation. '), t('The certificate of incorporation dated [date of incorporation] issued by the Registrar of Companies was placed before the Board and noted.')]),
    num([b('Memorandum and Articles. '), t('The Memorandum and Articles of Association, as registered, were taken note of.')]),
    num([b('Registered office. '), t('The registered office of the company is noted to be at [address]. The [title document / notarised lease or rent agreement] in the name of the company was placed before the Board and ratified.')]),
    num([b('First directors. '), t('The first directors named in the Articles, [names], were noted.')]),
    num([b('Disclosures of interest. '), t('The notices of disclosure of interest given by each director were read and recorded. [List the notices received.]')]),
    num([b('Additional directors. '), t('[Consider appointment of additional directors, or write "None".]')]),
    num([b('Chairman of the Board. '), t('[Appoint the Chairman of the Board, if one is to be appointed.]')]),
    num([b('First auditor. '), t('RESOLVED THAT [Name of CA / firm], Chartered Accountants, [firm registration number], be appointed first auditor of the company under section 139(6) of the Companies Act, 2013 to hold office until the conclusion of the first annual general meeting, on a remuneration of [amount], subject to receipt of their written consent and eligibility certificate.')]),
    num([b('Common seal. '), t('[Adopt a common seal, if the company uses one, or write "Not applicable".]')]),
    num([b('Bankers and bank account. '), t('RESOLVED THAT the company open a bank account with [bank name], and [Name(s)] be authorised to operate it as per the bank\'s mandate.')]),
    num([b('Share certificates. '), t('RESOLVED THAT share certificates be printed [if needed], and be issued to the subscribers to the Memorandum, [names and number of shares]. [Also authorise any dealings with depositories, if applicable.]')]),
    num([b('Preliminary expenses and agreements. '), t('The preliminary expenses of [amount] and the preliminary agreements [list, or "None"] were approved and ratified.')]),
    num([b('Key managerial personnel. '), t('[Record any appointment, if applicable, or write "Not applicable".]')]),
    num([b('Commencement of business. '), t('RESOLVED THAT [Name of director] be authorised to sign and file Form INC-20A (declaration of commencement of business) on behalf of the company, after verification by a practising professional.')]),
    num([b('Financial year. '), t('The financial year of the company is noted to end on [31 March].')]),
    num([b('Any other business. '), t('[Add other items, or write "None".]')]),
    p('There being no other business, the meeting ended at [time] with a vote of thanks to the Chair.'),
    note('Checks from ICSI Secretarial Standard SS-1 and section 173: give every director at least seven days\' written notice, with the agenda and notes on agenda. The Chairman initials each page, signs the last page, and adds the date and place of signing. Enter the minutes in the Minutes Book within 30 days of the meeting, and send each director a certified copy within 15 days of signing. If any director joins by video, the Meetings of Board Rules, rule 3, also apply: the notice must tell directors of that option, a roll call is taken at the start, the minutes must name the directors who joined by video, and draft minutes go to all directors within 15 days of the meeting for their comments (a director who does not reply within seven days, or the time the Board sets, is taken to approve). The items above follow the first-meeting list in Annexure B of SS-1.'),
    ...sign(['Chairman', 'Date: [date]    Place: [place]'])])

  await save('first-auditor-resolution.docx', [
    title('Board Resolution: Appointment of First Auditor'), note(NOTICE), sp(), ...MEETING,
    p('Extract of a resolution passed at the meeting of the Board of Directors held on [date].'),
    p([b('RESOLVED THAT '), t('pursuant to section 139(6) of the Companies Act, 2013 and the rules made under it, [Name of CA / firm], Chartered Accountants, [firm registration number], having consented to act and having confirmed in writing that they satisfy the eligibility conditions, be and are hereby appointed the first auditor of the company, to hold office from the date of this resolution until the conclusion of the first annual general meeting of the company, on a remuneration of [amount] plus applicable taxes and reimbursement of out-of-pocket expenses.')]),
    p([b('RESOLVED FURTHER THAT '), t('[Name of director] be authorised to issue the letter of appointment, to file Form ADT-1 with the Registrar of Companies if it is required, and to do everything else needed to give effect to this resolution.')]),
    note('Section 139(6): the Board appoints the first auditor within 30 days of registration. If it does not, it must tell the members, who appoint one at an extraordinary general meeting within 90 days. The first auditor holds office only until the first AGM, where the members must appoint an auditor under section 139(1). The Act text for the 15-day notice to the Registrar (ADT-1) sits in section 139(1) and refers to the meeting where the auditor is appointed; section 139(6) does not repeat it. Ask your CA whether to file ADT-1 for the first auditor as well.'),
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
    bullet('a certificate that (a) you are eligible for appointment and not disqualified under the Companies Act, 2013, the Chartered Accountants Act, 1949 and the rules and regulations made under them; (b) the appointment is as per the term provided under the Act; (c) the appointment is within the limits laid down by or under the Act; and (d) the list of proceedings pending against you or your firm or any partner, on professional matters of conduct, as disclosed in the certificate, is true and correct. The certificate must also say whether you satisfy the criteria in section 141 of the Act;'),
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
    p([b('NOTICE '), t('is hereby given that the [serial number, e.g. First] Annual General Meeting of the members of [Company name] will be held on [day, date] at [time, between 9 a.m. and 6 p.m.] at [full address of venue, with a route map and prominent landmark] to transact the following business.')]),
    h('Ordinary business'),
    num('To receive, consider and adopt the audited financial statements of the company for the year ended [31 March 20XX], together with the reports of the Board of Directors and the Auditor.'),
    num('To appoint a director in place of [Name], who retires by rotation and, being eligible, offers himself or herself for re-appointment. [Delete if not applicable.]'),
    num('To appoint [Name of CA / firm], as recommended by the Board, as statutory auditor of the company, to hold office from the conclusion of this meeting until the conclusion of the sixth annual general meeting, and to fix their remuneration. [Section 139(1). Attach the auditor\'s consent and eligibility certificate.]'),
    h('Special business'), p('[Add any special business here, with an explanatory statement for each item, or write "None".]'),
    h('Notes'),
    p('A member entitled to attend and vote is entitled to appoint a proxy to attend and vote instead of himself or herself. A proxy need not be a member. [Delete if your Articles do not allow proxies.]'),
    p('An attendance slip and a proxy form are attached to this notice.'),
    p('By order of the Board of Directors'), ...sign(['[Name], Director', 'Date: [date]    Place: [place]']),
    note('Checks from section 101, section 96 and ICSI Secretarial Standard SS-2: give the notice at least 21 clear days before the meeting, to every member, the auditor and every director. A shorter notice is allowed for an AGM only if members holding at least 95 per cent of those entitled to vote agree in writing or electronically. Call the meeting between 9 a.m. and 6 p.m. on a day that is not a National Holiday. Hold it at the registered office or within the same city, town or village, or anywhere in India if all members agree in advance in writing or electronically (unlisted company). The first AGM must be held within nine months of the end of the first financial year. After appointing the auditor, the Act (section 139(1)) requires notice to the Registrar within 15 days of the meeting, which is done on Form ADT-1.')])

  await save('agm-minutes.docx', [
    title('Minutes of the Annual General Meeting'), note(NOTICE), sp(), ...MEETING,
    p([b('Annual General Meeting number: '), t('[serial number, e.g. First]')]),
    p([b('Held on: '), t('[day, date] at [venue]. The meeting began at [time].')]),
    p([b('Directors present: '), t('[names, with the person in the Chair first]    '), b('Company Secretary: '), t('[name, or "None"]')]),
    p([b('Members: '), t('[number] members present in person or by representative, and [number] proxies representing [number] shares. Quorum (two members personally present for a private company, unless the Articles ask for more) was present throughout.')]),
    p([b('Auditor: '), t('[Name], statutory auditor, [was present / was represented by ___].')]),
    p('[Name] took the Chair [by election / as Chairman of the Board]. The Chairman made brief opening remarks, summarised here: [summary].'),
    p('The notice convening the meeting was taken as read. The statutory registers, the Auditor\'s Report and the other documents required by the Act were available for inspection. [Record any qualification, observation or comment in the Auditor\'s Report that was read out, or write "The Auditor\'s Report had no qualification".]'),
    h('Resolutions'),
    num([b('Financial statements. '), t('Passed as an ordinary resolution: the audited financial statements for the year ended [31 March 20XX] were adopted. Proposed by [name], seconded by [name]. [Passed by a show of hands / by a majority of ___.]')]),
    num([b('Auditor. '), t('Passed as an ordinary resolution: [Name of CA / firm] were appointed statutory auditor until the conclusion of the sixth annual general meeting, on a remuneration of [amount]. Proposed by [name], seconded by [name]. [Majority.]')]),
    num([b('Other items. '), t('[For each item: the type of resolution, who proposed and seconded it, and the majority. Or write "None".]')]),
    p('Clarifications given to members on the agenda items: [summary, or "None asked"].'),
    p('The meeting concluded at [time] with a vote of thanks to the Chair.'),
    note('Checks from ICSI Secretarial Standard SS-2 (section 17): enter the minutes in the Minutes Book within 30 days of the meeting. The Chairman signs and dates them within 30 days, initials each page, signs the last page, and adds the date and place of signing. Record the AGM date in ComplyOS once the meeting is held. The annual return and the financial statements are due a set number of days after it.'),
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
