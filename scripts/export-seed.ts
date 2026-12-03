import { exec } from "node:child_process"
import fs, { writeFile } from "node:fs"
import path from "node:path"

function findSqlitePath(dir: string): string | null {
  if (!fs.existsSync(dir)) return null

  const entries = fs.readdirSync(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      const found = findSqlitePath(fullPath)
      if (found) return found
    } else if (
      entry.isFile() &&
      entry.name.endsWith(".sqlite") &&
      entry.name !== "metadata.sqlite"
    ) {
      return path.relative(process.cwd(), fullPath).replace(/\\/g, "/")
    }
  }

  return null
}

const dbPath = findSqlitePath(".wrangler/state/v3/d1")

if (!dbPath) {
  console.error("Cannot find .sqlite file in .wrangler/state/v3/d1")
  process.exit(1)
}

exec(`pnpm emdash export-seed -d ${dbPath}`, (error, stdout, stderr) => {
  if (error) {
    console.error(error)
    process.exit(1)
  }
  if (stderr) console.error(stderr)
  if (stdout) {
    writeFile(".emdash/seed.json", stdout, (err) => {
      if (err) console.error(err)
    })
  }
})
