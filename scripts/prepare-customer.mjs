import { access, cp, mkdir, readFile, writeFile } from 'node:fs/promises'
// Preserve the current configuration for review. This command never deletes photographs or overwrites an existing backup.
try { await access('customer-configuration-backup'); throw new Error('A backup already exists. Rename or remove it after review before running again.') }
catch (error) { if (error.code !== 'ENOENT') throw error }
await mkdir('customer-configuration-backup')
await cp('src/config', 'customer-configuration-backup', { recursive: true })
for (const name of ['wedding','theme','site']) {
  const source = await readFile(`templates/${name}.customer.example.ts`, 'utf8')
  await writeFile(`src/config/${name}.config.ts`, source.replace("from '../src/types/wedding'", "from '../types/wedding'"))
}
console.log('Copied customer examples into src/config/. Original configuration is in customer-configuration-backup/. Fill all placeholders and replace/remove sample photos and sample-qr.svg before building. Add the backup directory to .gitignore or remove it after review.')
