// ComplyOS v2 obligation engine. Pure functions: no database, no network, no clock.
// Dates are ISO strings (YYYY-MM-DD) handled in UTC so results never depend on time zone.

export type Confidence = 'primary' | 'secondary' | 'unverified'
export type Predicate =
  | { all: Predicate[] }
  | { any: Predicate[] }
  | { not: Predicate }
  | { field: string; eq?: unknown; in?: unknown[]; gte?: number; lte?: number; is_true?: boolean; is_false?: boolean }

export interface Rule {
  id: string
  code: string
  area: string
  title: string
  who_does: Who
  who_does_small?: Who | null
  who_basis?: string | null
  who_confidence?: Confidence | null
  recurrence: 'once' | 'annual' | 'half_yearly' | 'quarterly' | 'monthly' | 'event'
  due_rule: Record<string, any>
  applies_when: Predicate
  confidence: Confidence
  effective_from: string
  effective_to?: string | null
}
/** A: founder alone. B: founder files, a practising CA/CS/CMA certifies. C: founder acts, a professional must be involved (e.g. the auditor). D: professional only. */
export type Who = 'founder' | 'founder_pro_certifies' | 'founder_with_professional' | 'professional_only'
export function whoFor(rule: { who_does: Who; who_does_small?: Who | null }, isSmall: boolean): Who {
  return isSmall && rule.who_does_small ? rule.who_does_small : rule.who_does
}
export interface Profile {
  entity_type: string
  incorporation_date: string
  fy_end_month: number
  paid_up_capital_inr?: number | null
  last_fy_turnover_inr?: number | null
  employee_count?: number
  has_foreign_investment?: boolean
  [k: string]: unknown
}
export interface Event { event_type: string; happened_on: string; period_key?: string | null }
export interface Relief { id: string; rule_code: string; period_key: string; relaxed_due_on: string; valid_from: string; valid_to: string }

export interface Item {
  rule_id: string
  rule_code: string
  period_key: string
  due_on: string | null
  due_explained: string
  relief_id: string | null
  needs_professional: boolean
}
export type Urgency = 'late' | 'soon' | 'upcoming' | 'waiting'

// ---------------------------------------------------------------- dates
const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)) }
export function addDays(s: string, n: number) { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return iso(d) }
export function addMonths(s: string, n: number) {
  const d = parse(s); const day = d.getUTCDate()
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n)
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()
  d.setUTCDate(Math.min(day, last)); return iso(d)
}
export function daysBetween(a: string, b: string) { return Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000) }
function endOfMonth(y: number, m: number) { return iso(new Date(Date.UTC(y, m, 0))) } // m is 1-12
export function fmt(s: string) { const d = parse(s); return `${d.getUTCDate()} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]} ${d.getUTCFullYear()}` }

/** End date of the financial year that contains `s`. */
export function fyEndFor(s: string, fyEndMonth: number) {
  const d = parse(s); const y = d.getUTCFullYear(); const m = d.getUTCMonth() + 1
  const endYear = m <= fyEndMonth ? y : y + 1
  return endOfMonth(endYear, fyEndMonth)
}
export function fyLabel(fyEnd: string) { const y = parse(fyEnd).getUTCFullYear(); return `FY${y - 1}-${String(y).slice(2)}` }

// ---------------------------------------------------------------- predicates
export function derive(p: Profile): Record<string, unknown> {
  const paid = p.paid_up_capital_inr, turn = p.last_fy_turnover_inr
  // Small company: paid-up <= Rs 10 cr and turnover <= Rs 100 cr (G.S.R. 880(E), secondary source).
  // Unknown figures count as small: a new startup that has not told us is almost always below the limits.
  const small = (paid == null || paid <= 10_00_00_000) && (turn == null || turn <= 100_00_00_000)
  return { ...p, is_small_company: small, deducts_tds: p.deducts_tds === true }
}
export function evalPredicate(pred: Predicate, ctx: Record<string, unknown>): boolean {
  if ('all' in pred) return pred.all.every(x => evalPredicate(x, ctx))
  if ('any' in pred) return pred.any.some(x => evalPredicate(x, ctx))
  if ('not' in pred) return !evalPredicate(pred.not, ctx)
  const v = ctx[pred.field]
  if ('eq' in pred) return v === pred.eq
  if (pred.in) return pred.in.includes(v)
  if (pred.gte !== undefined) return typeof v === 'number' && v >= pred.gte
  if (pred.lte !== undefined) return typeof v === 'number' && v <= pred.lte
  if (pred.is_true !== undefined) return (v === true) === pred.is_true
  if (pred.is_false !== undefined) return (v === false || v == null) === pred.is_false
  return false
}

// ---------------------------------------------------------------- due dates
const addTo = (s: string, add: { days?: number; months?: number }) => {
  let r = s
  if (add.months) r = addMonths(r, add.months)
  if (add.days) r = addDays(r, add.days)
  return r
}
const describeAdd = (add: { days?: number; months?: number }) =>
  add.months ? `${add.months} months` : `${add.days} days`

function expand(rule: Rule, p: Profile, events: Event[], today: string, windowDays: number): Item[] {
  const r = rule.due_rule, base = { rule_id: rule.id, rule_code: rule.code, relief_id: null, needs_professional: rule.who_does !== 'founder' }
  const out: Item[] = []
  const lo = addDays(today, -400), hi = addDays(today, windowDays)
  const inWin = (d: string) => d >= lo && d <= hi
  if (r.fixed) {
    for (let y = parse(lo).getUTCFullYear(); y <= parse(hi).getUTCFullYear(); y++) {
      const d = `${y}-${pad(r.fixed.month)}-${pad(r.fixed.day)}`
      if (d > p.incorporation_date && inWin(d) && d >= rule.effective_from)
        out.push({ ...base, period_key: String(y), due_on: d, due_explained: `Every year on ${r.fixed.day} ${fmt(d).split(' ')[1]}` })
    }
  } else if (r.monthly) {
    // Monthly duties such as TDS only start once the founder records the first month they deducted.
    const fe = r.monthly.from_event as string | undefined
    let start = lo
    if (fe) {
      const first = events.filter(e => e.event_type === fe).map(e => e.happened_on).sort()[0]
      if (!first) return [{ ...base, period_key: 'next', due_on: null, due_explained: `Starts when you record: ${fe.replace(/_/g, ' ')}` }]
      if (first > start) start = first
    }
    let m = `${(fe && start > lo ? start : lo).slice(0, 7)}-01`
    while (m <= hi) {
      const nxt = addMonths(m, 1); const ny = parse(nxt).getUTCFullYear(), nm = parse(nxt).getUTCMonth() + 1
      const isMarch = parse(m).getUTCMonth() + 1 === 3
      const due = isMarch ? `${ny}-04-30` : `${ny}-${pad(nm)}-${pad(r.monthly.day)}`
      if (inWin(due) && endOfMonth(parse(m).getUTCFullYear(), parse(m).getUTCMonth() + 1) >= p.incorporation_date && due >= rule.effective_from)
        out.push({ ...base, period_key: m.slice(0, 7), due_on: due, due_explained: isMarch ? 'March deductions: 30 April' : `The ${r.monthly.day}th of the month after you deduct` })
      m = nxt
    }
  } else if (r.anchor === 'incorporation_date') {
    const d = addTo(p.incorporation_date, r.add)
    out.push({ ...base, period_key: 'once', due_on: d, due_explained: `${describeAdd(r.add)} after incorporation on ${fmt(p.incorporation_date)}` })
  } else if (r.anchor === 'incorporation_fy_end') {
    const fy = fyEndFor(p.incorporation_date, p.fy_end_month)
    out.push({ ...base, period_key: 'once', due_on: addTo(fy, r.add), due_explained: `${describeAdd(r.add)} after the end of your first financial year on ${fmt(fy)}` })
  } else if (r.anchor === 'fy_end') {
    let fy = fyEndFor(p.incorporation_date, p.fy_end_month)
    for (let i = 0; i < 40; i++) {
      // The first year can have its own period, e.g. the first AGM is due 9 months after the first year end.
      const add = i === 0 && r.first_add ? r.first_add : r.add
      const d = addTo(fy, add)
      if (d > hi) break
      if (inWin(d) && d >= rule.effective_from)
        out.push({ ...base, period_key: fyLabel(fy), due_on: d, due_explained: `${describeAdd(add)} after your ${i === 0 && r.first_add ? 'first ' : ''}year end on ${fmt(fy)}` })
      fy = endOfMonth(parse(fy).getUTCFullYear() + 1, p.fy_end_month)
    }
  } else if (typeof r.anchor === 'string' && r.anchor.startsWith('event:')) {
    const type = r.anchor.slice(6)
    const matches = events.filter(e => e.event_type === type)
    if (rule.recurrence === 'once') {
      const e = matches.sort((a, b) => a.happened_on.localeCompare(b.happened_on))[0]
      if (e) out.push({ ...base, period_key: 'once', due_on: addTo(e.happened_on, r.add), due_explained: `${describeAdd(r.add)} after ${type.replace(/_/g, ' ')} on ${fmt(e.happened_on)}` })
      else out.push({ ...base, period_key: 'once', due_on: null, due_explained: `Starts when you record: ${type.replace(/_/g, ' ')}` })
    } else {
      // "latest": the duty repeats from the most recent event (e.g. next board meeting within 120 days of the last one).
      const used = r.latest ? [...matches].sort((a, b) => a.happened_on.localeCompare(b.happened_on)).slice(-1) : matches
      for (const e of used) {
        // An annual meeting or filing is for the year that ENDED before the event, so step back one year.
        const pk = e.period_key || (r.latest ? `after-${e.happened_on}` : fyLabel(addMonths(fyEndFor(e.happened_on, p.fy_end_month), -12)))
        out.push({ ...base, period_key: pk, due_on: addTo(e.happened_on, r.add), due_explained: `${describeAdd(r.add)} after your ${type.replace(/_/g, ' ')} on ${fmt(e.happened_on)}` })
      }
      if (!matches.length) out.push({ ...base, period_key: 'next', due_on: null, due_explained: `Starts when you record: ${type.replace(/_/g, ' ')}` })
    }
  }
  return out
}

/** Work out what applies to this company. `rules` must be published rules only. */
export function generate(profile: Profile, rules: Rule[], events: Event[], reliefs: Relief[], today: string, windowDays = 400): Item[] {
  const ctx = derive(profile), items: Item[] = []
  for (const rule of rules) {
    if (rule.effective_from > today || (rule.effective_to && rule.effective_to < today)) continue
    if (!evalPredicate(rule.applies_when, ctx)) continue
    const needsPro = whoFor(rule, ctx.is_small_company === true) !== 'founder'
    for (const it of expand(rule, profile, events, today, windowDays)) {
      it.needs_professional = needsPro
      const rel = reliefs.find(x => x.rule_code === rule.code && x.period_key === it.period_key && x.valid_from <= today && today <= x.valid_to)
      if (rel && it.due_on && rel.relaxed_due_on > it.due_on) {
        it.relief_id = rel.id; it.due_explained += `; extra time to ${fmt(rel.relaxed_due_on)} without additional fee (government order)`; it.due_on = rel.relaxed_due_on
      }
      items.push(it)
    }
  }
  return items.sort((a, b) => (a.due_on ?? '9999').localeCompare(b.due_on ?? '9999'))
}

export function urgency(due_on: string | null, today: string): Urgency {
  if (!due_on) return 'waiting'
  const d = daysBetween(today, due_on)
  return d < 0 ? 'late' : d <= 30 ? 'soon' : 'upcoming'
}

/** Colour rule: red only when we are sure of the law; unverified rules show amber "check with your CA". */
export function marker(u: Urgency, c: Confidence): 'red' | 'amber' | 'none' {
  if (c === 'unverified') return u === 'late' || u === 'soon' ? 'amber' : 'none'
  return u === 'late' ? 'red' : u === 'soon' ? 'amber' : 'none'
}
