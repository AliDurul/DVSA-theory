// Unit tests for src/lib/hazardScore.js. Run: npm run test:hazard
import assert from 'node:assert/strict'
import { pointsAt, bands, cheatReason, scoreClip } from '../src/lib/hazardScore.js'

let n = 0
const test = (name, fn) => {
  fn()
  n++
  console.log('ok -', name)
}

test('bands split the window into five equal parts', () => {
  const b = bands(10, 20)
  assert.deepEqual(b.map((x) => x.points), [5, 4, 3, 2, 1])
  assert.equal(b[0].from, 10)
  assert.equal(b[4].to, 20)
})

test('points depend on how early the click is', () => {
  assert.equal(pointsAt(10, 10, 20), 5)
  assert.equal(pointsAt(11.9, 10, 20), 5)
  assert.equal(pointsAt(12, 10, 20), 4)
  assert.equal(pointsAt(15, 10, 20), 3)
  assert.equal(pointsAt(19.99, 10, 20), 1)
  assert.equal(pointsAt(20, 10, 20), 1)
})

test('clicks outside the window score 0', () => {
  assert.equal(pointsAt(9.9, 10, 20), 0)
  assert.equal(pointsAt(20.1, 10, 20), 0)
})

test('first click inside the window counts, early clicks are not penalised', () => {
  const r = scoreClip([5, 13, 15], [{ start: 10, end: 20 }], 60)
  assert.equal(r.total, 4)
  assert.equal(r.perHazard[0].clickAt, 13)
  assert.equal(r.cheat, null)
})

test('no click scores 0', () => {
  const r = scoreClip([], [{ start: 10, end: 20 }], 60)
  assert.equal(r.total, 0)
  assert.equal(r.perHazard[0].clickAt, null)
})

test('two hazards are scored separately', () => {
  const r = scoreClip([11, 45], [{ start: 10, end: 20 }, { start: 40, end: 50 }], 60)
  assert.deepEqual(r.perHazard.map((h) => h.points), [5, 3])
  assert.equal(r.total, 8)
  assert.equal(r.max, 10)
})

test('clicks are sorted before scoring', () => {
  const r = scoreClip([45, 11], [{ start: 10, end: 20 }], 60)
  assert.equal(r.perHazard[0].clickAt, 11)
})

test('too many clicks scores 0 for the clip', () => {
  const clicks = Array.from({ length: 16 }, (_, i) => i * 3.7 + Math.random())
  assert.ok(cheatReason(clicks, 70))
  assert.equal(scoreClip(clicks, [{ start: 10, end: 20 }], 70).total, 0)
})

test('clicking too often for the clip length scores 0', () => {
  assert.ok(cheatReason([1, 2.5, 3, 5, 6.2, 8], 10))
})

test('a steady rhythm scores 0', () => {
  const clicks = [2, 4, 6, 8, 10, 12]
  assert.equal(cheatReason(clicks, 60), 'Clicking in a regular pattern')
})

test('a few sensible clicks are fine', () => {
  assert.equal(cheatReason([12, 13.1, 30, 31.5], 60), null)
  assert.equal(cheatReason([5, 9, 20, 22, 40, 47], 60), null)
})

console.log(`\n${n} tests passed`)
