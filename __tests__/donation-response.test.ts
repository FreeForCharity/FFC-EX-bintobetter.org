// Tests for the donation-check classifier used by post-deploy-smoke.yml.
import { describe, expect, it } from 'vitest'
import { createRequire } from 'node:module'
import path from 'node:path'

const requireScript = createRequire(path.join(process.cwd(), 'package.json'))
const { classifyDonationResponse } = requireScript('./scripts/classify-donation-response.cjs')

const block = {
  provider: 'zeffy',
  status: 403,
  server: 'cloudflare',
  body: '<title>Attention Required! | Cloudflare</title><h1>Sorry, you have been blocked</h1>',
}
// Cloudflare's managed challenge carries `cf-mitigated: challenge`.
const managed = {
  provider: 'zeffy',
  status: 403,
  server: 'cloudflare',
  mitigated: 'challenge',
  body: '<title>Just a moment...</title>',
}
// Shape measured 2026-11-12: identical for a live hosted button and a made-up one.
const dataDome = {
  provider: 'paypal',
  status: 403,
  server: '',
  body: '<html lang="en"><head><title>paypal.com</title><script>var re=new RegExp(\'datadome=([^;]+)\')</script>',
}
type Case = [string, Record<string, unknown>, string]
const cases: Case[] = [
  ['the exact observed Zeffy Cloudflare block', block, 'automation-blocked'],
  ['a block from PayPal instead of Zeffy', { ...block, provider: 'paypal' }, 'unreachable'],
  ['a 404 with the block page', { ...block, status: 404 }, 'unreachable'],
  ['a block page not served by Cloudflare', { ...block, server: 'nginx' }, 'unreachable'],
  ['a plain Forbidden body', { ...block, body: 'Forbidden' }, 'unreachable'],
  ['only half the block page text', { ...block, body: '<h1>Sorry, you have been blocked</h1>' }, 'unreachable'],
  ["Zeffy's Cloudflare managed challenge", managed, 'automation-blocked'],
  ['a managed challenge without the header', { ...managed, mitigated: '' }, 'unreachable'],
  ['cf-mitigated: block', { ...managed, mitigated: 'block' }, 'unreachable'],
  ['a managed challenge not from Cloudflare', { ...managed, server: 'nginx' }, 'unreachable'],
  ['a managed challenge with a 404', { ...managed, status: 404 }, 'unreachable'],
  ['a managed challenge from PayPal', { ...managed, provider: 'paypal' }, 'unreachable'],
  ["PayPal's DataDome challenge", dataDome, 'automation-blocked'],
  ['the DataDome page from Zeffy', { ...dataDome, provider: 'zeffy' }, 'unreachable'],
  ['the DataDome page with a 404', { ...dataDome, status: 404 }, 'unreachable'],
  ['a PayPal Forbidden page', { ...dataDome, body: '<title>paypal.com</title>Forbidden' }, 'unreachable'],
  ['a non-PayPal page mentioning datadome', { ...dataDome, body: '<title>Error</title><script>datadome</script>' }, 'unreachable'],
  ['a successful provider response', { provider: 'zeffy', status: 200 }, 'reachable'],
  ['a connection failure', { provider: 'zeffy', status: 0 }, 'unreachable'],
]

describe('donation response classification', () => {
  it.each(cases)('%s', (_name: string, response: Record<string, unknown>, expected: string) => {
    expect(classifyDonationResponse(response)).toBe(expected)
  })
})
