import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const input = process.argv[2]

if (!input || !/^https?:\/\/[^/\s]+/i.test(input)) {
  console.error('Usage: npm run set-url -- https://your-domain.com')
  process.exit(1)
}

const url = input.replace(/\/+$/, '')
const file = fileURLToPath(new URL('../app/site.config.json', import.meta.url))

writeFileSync(file, `${JSON.stringify({ url }, null, 2)}\n`)
console.log(`Live URL set to ${url}`)
console.log('Now run: npm run build')
