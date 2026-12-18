import test from 'node:test'
import assert from 'node:assert/strict'
import { whoFor, generate, evalPredicate, derive, urgency, marker, fyEndFor, addMonths } from '../app/comply2/lib/engine.ts'

const rule = (code, due_rule, applies_when = { all: [] }, extra = {}) => ({
  id: code, code, area: 'company_law', title: code, who_does: 'founder', recurrence: 'once',
  due_rule, applies_when, confidence: 'secondary', effective_from: '2013-04-01', ...extra })
const co = { entity_type: 'private_limited', incorporation_date: '2026-10-20', fy_end_month: 3 }

test('30 days after incorporation', () => {
  const [i] = generate(co, [rule('A', { anchor: 'incorporation_date', add: { days: 30 } })], [], [], '2026-12-14')
  assert.equal(i.due_on, '2026-11-19'); assert.equal(urgency(i.due_on, '2026-12-14'), 'late')
})
test('180 days after incorporation', () => {
  const [i] = generate(co, [rule('B', { anchor: 'incorporation_date', add: { days: 180 } })], [], [], '2026-12-14')
  assert.equal(i.due_on, '2027-04-18')
})
test('AGM six months after first year end', () => {
  const r = rule('AGM', { anchor: 'fy_end', add: { months: 6 } }, { all: [] }, { recurrence: 'annual' })
  const i = generate(co, [r], [], [], '2026-12-14')
  assert.equal(i[0].due_on, '2027-09-30'); assert.equal(i[0].period_key, 'FY2026-27')
})
test('event rules wait until the event is recorded, then count from it', () => {
  const r = rule('AOC', { anchor: 'event:agm_held', add: { days: 30 } }, { all: [] }, { recurrence: 'annual' })
  assert.equal(generate(co, [r], [], [], '2027-10-01')[0].due_on, null)
  const i = generate(co, [r], [{ event_type: 'agm_held', happened_on: '2027-09-20' }], [], '2027-10-01')
  assert.equal(i[0].due_on, '2027-10-20'); assert.equal(i[0].period_key, 'FY2026-27')
})
test('relief moves the date and says so; expired relief is ignored', () => {
  const r = rule('AOC', { anchor: 'event:agm_held', add: { days: 30 } }, { all: [] }, { recurrence: 'annual' })
  const ev = [{ event_type: 'agm_held', happened_on: '2026-09-20', period_key: 'FY2025-26' }]
  const relief = { id: 'R', rule_code: 'AOC', period_key: 'FY2025-26', relaxed_due_on: '2026-12-31', valid_from: '2026-10-24', valid_to: '2027-03-31' }
  const i = generate({ ...co, incorporation_date: '2024-01-10' }, [r], ev, [relief], '2026-11-01')
  assert.equal(i[0].due_on, '2026-12-31'); assert.equal(i[0].relief_id, 'R'); assert.match(i[0].due_explained, /without additional fee/)
  const j = generate({ ...co, incorporation_date: '2024-01-10' }, [r], ev, [relief], '2027-06-01')
  assert.equal(j[0].relief_id, null)
})
test('predicates: all/any/not and comparators', () => {
  const ctx = { entity_type: 'opc', employee_count: 20 }
  assert.ok(evalPredicate({ all: [{ field: 'entity_type', in: ['opc'] }, { field: 'employee_count', gte: 20 }] }, ctx))
  assert.ok(!evalPredicate({ not: { field: 'entity_type', in: ['opc'] } }, ctx))
  assert.ok(evalPredicate({ any: [{ field: 'employee_count', lte: 5 }, { field: 'entity_type', eq: 'opc' }] }, ctx))
})
test('rules that do not apply are left out', () => {
  const r = rule('FLA', { fixed: { month: 7, day: 15 } }, { all: [{ field: 'has_foreign_investment', is_true: true }] }, { recurrence: 'annual' })
  assert.equal(generate(co, [r], [], [], '2027-01-01').length, 0)
  assert.ok(generate({ ...co, has_foreign_investment: true }, [r], [], [], '2027-01-01').length > 0)
})
test('MGT-7 is skipped for small companies; big companies get it', () => {
  const r = rule('MGT7', { anchor: 'event:agm_held', add: { days: 60 } }, { all: [{ not: { all: [{ field: 'is_small_company', is_true: true }] } }] }, { recurrence: 'annual' })
  const ev = [{ event_type: 'agm_held', happened_on: '2027-09-20' }]
  assert.equal(generate(co, [r], ev, [], '2027-10-01').length, 0)
  assert.equal(generate({ ...co, paid_up_capital_inr: 20_00_00_000 }, [r], ev, [], '2027-10-01').length, 1)
  assert.equal(derive({ ...co, last_fy_turnover_inr: 150_00_00_000 }).is_small_company, false)
})
test('TDS: nothing late until the founder records a first deduction; then 7th of next month, March to 30 April', () => {
  const r = rule('TDS', { monthly: { day: 7, from_event: 'tds_first_deduction' } }, { all: [] }, { recurrence: 'monthly' })
  const none = generate({ ...co, employee_count: 3 }, [r], [], [], '2026-12-14')
  assert.equal(none.length, 1); assert.equal(none[0].due_on, null)
  const ev = [{ event_type: 'tds_first_deduction', happened_on: '2027-01-10' }]
  const items = generate(co, [r], ev, [], '2027-03-20', 60)
  assert.equal(items.find(x => x.period_key === '2026-12'), undefined)
  const mar = items.find(x => x.period_key === '2027-03'); const feb = items.find(x => x.period_key === '2027-02')
  assert.equal(mar.due_on, '2027-04-30'); assert.equal(feb.due_on, '2027-03-07')
})
test('colour rule: unverified is never red', () => {
  assert.equal(marker('late', 'unverified'), 'amber'); assert.equal(marker('late', 'secondary'), 'red')
  assert.equal(marker('upcoming', 'primary'), 'none'); assert.equal(marker('soon', 'primary'), 'amber')
})
test('date helpers', () => {
  assert.equal(fyEndFor('2026-10-20', 3), '2027-03-31'); assert.equal(fyEndFor('2026-02-01', 3), '2026-03-31')
  assert.equal(addMonths('2027-03-31', 6), '2027-09-30')
})
test('first AGM is due 9 months after the first year end, later ones 6', () => {
  const r = rule('AGM', { anchor: 'fy_end', add: { months: 6 }, first_add: { months: 9 } }, { all: [] }, { recurrence: 'annual' })
  const c = { ...co, incorporation_date: '2026-05-07' }
  const items = generate(c, [r], [], [], '2027-04-01', 800)
  assert.equal(items[0].due_on, '2027-12-31'); assert.equal(items[1].due_on, '2028-09-30')
})
test('director KYC: once, 30 June in the third year after the first year end (39 months)', () => {
  const r = rule('KYC', { anchor: 'incorporation_fy_end', add: { months: 39 } })
  const [i] = generate({ ...co, incorporation_date: '2026-05-07' }, [r], [], [], '2026-12-14', 2000)
  assert.equal(i.due_on, '2030-06-30')
})
test('who label: small company can use its own label; needs_professional follows it', () => {
  const r = rule('ADT', { anchor: 'event:auditor_appointed', add: { days: 15 } }, { all: [] }, { who_does: 'founder_pro_certifies', who_does_small: 'founder' })
  assert.equal(whoFor(r, true), 'founder'); assert.equal(whoFor(r, false), 'founder_pro_certifies')
  const ev = [{ event_type: 'auditor_appointed', happened_on: '2026-06-01' }]
  assert.equal(generate(co, [r], ev, [], '2026-06-05')[0].needs_professional, false)
  assert.equal(generate({ ...co, last_fy_turnover_inr: 200_00_00_000 }, [r], ev, [], '2026-06-05')[0].needs_professional, true)
})

test('latest: the duty counts from the most recent event only', () => {
  const r = rule('BM', { anchor: 'event:board_meeting_held', add: { days: 120 }, latest: true }, { all: [] }, { recurrence: 'event' })
  assert.equal(generate(co, [r], [], [], '2027-01-10')[0].due_on, null)
  const ev = [{ event_type: 'board_meeting_held', happened_on: '2026-11-01' }, { event_type: 'board_meeting_held', happened_on: '2027-01-05' }]
  const i = generate(co, [r], ev, [], '2027-01-10')
  assert.equal(i.length, 1); assert.equal(i[0].due_on, '2027-05-05'); assert.equal(i[0].period_key, 'after-2027-01-05')
})
test('fixed date rule: half-year board meeting deadlines repeat every year', () => {
  const r = rule('H1', { fixed: { day: 30, month: 6 } }, { all: [] }, { recurrence: 'annual' })
  const i = generate({ ...co, incorporation_date: '2026-05-07' }, [r], [], [], '2026-12-18')
  assert.ok(i.some(x => x.due_on === '2027-06-30') || i.some(x => x.due_on === '2026-06-30'))
})
