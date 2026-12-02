// Checks that kk.json, ru.json and en.json have exactly the same keys (NFR-07)
import { readFileSync } from 'node:fs'

const langs = ['kk', 'ru', 'en']
const files = Object.fromEntries(
  langs.map((l) => [l, JSON.parse(readFileSync(new URL(`../src/locales/${l}.json`, import.meta.url)))]),
)

function keys(obj, prefix = '') {
  if (typeof obj !== 'object' || obj === null) return [prefix]
  return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k))
}

const base = new Set(keys(files.en))
let ok = true
for (const l of ['kk', 'ru']) {
  const other = new Set(keys(files[l]))
  for (const k of base) if (!other.has(k)) { console.error(`${l}.json is missing ${k}`); ok = false }
  for (const k of other) if (!base.has(k)) { console.error(`${l}.json has extra key ${k}`); ok = false }
}
// Language-independent values (links, technology names) must be identical in all files
const value = (obj, k) => k.split('.').reduce((o, p) => o[p], obj)
for (const k of base) {
  if (!/\.link$|\.stack\.\d+$/.test(k)) continue
  for (const l of ['kk', 'ru']) {
    if (value(files[l], k) !== value(files.en, k)) { console.error(`${l}.json differs from en.json at ${k}`); ok = false }
  }
}

for (const l of langs) {
  for (const k of keys(files[l])) {
    const v = k.split('.').reduce((o, p) => o[p], files[l])
    if (v === '' && !k.endsWith('.link')) { console.error(`${l}.json has empty value at ${k}`); ok = false }
  }
}
console.log(ok ? `OK: ${base.size} keys match in ${langs.join(', ')}` : 'Locale check failed')
process.exit(ok ? 0 : 1)
