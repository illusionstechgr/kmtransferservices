import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = path.join(root, 'dist')

if (!existsSync(dist)) {
  console.error('dist/ not found. Run the build first.')
  process.exit(1)
}

// Copy the built, single-file site to the repository root so index.html can be
// opened directly (file://) and so GitHub Pages can also deploy from the root.
for (const entry of readdirSync(dist)) {
  const from = path.join(dist, entry)
  const to = path.join(root, entry)
  mkdirSync(path.dirname(to), { recursive: true })
  cpSync(from, to, { recursive: true, force: true })
}

console.log('Copied dist/ to the repository root (index.html ready to open).')
