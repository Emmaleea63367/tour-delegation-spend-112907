import { equal, ok } from 'node:assert/strict'
import { test } from 'node:test'
import { loadPeers } from './lab.mjs'

test('同额池的两份真实报价和供应回执引用', async () => {
  const { sources, scripts } = await loadPeers()
  const byId = (peer, id) => sources[peer].find(row => row.id === id)
  const first = byId('delegation', 'r-19')
  const second = byId('delegation', 'r-23')
  equal(first.authority, second.authority)
  equal(byId('supply-east', first.quote).amount, first.value)
  equal(byId('supply-west', second.quote).amount, second.value)
  const pool = byId('delegation', first.authority)
  ok(first.value < pool.limit && second.value < pool.limit)
  ok(first.value + second.value > pool.limit)
  equal(scripts['supply-east'].cancellation[first.id].at(-1).body.reference, first.id)
})
