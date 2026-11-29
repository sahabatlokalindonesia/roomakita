<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## STANDAR CODING: PONYTAIL / CAVEMAN MODE (WAJIB & PERMANEN)

1. **JANGAN SAMPAI KODE RIBUAN BARIS**:
   - Kode yang berlebihan membuat lag, sulit di-debug, dan membengkakkan bundle.
   - Sederhanakan fungsi, hindari repetisi, pecah atau ringkas logika tanpa mengurangi fungsionalitas.
   - Setiap file diutamakan di bawah 250-300 baris.

2. **YAGNI (You Aren't Gonna Need It)**:
   - Kode terbaik adalah kode yang tidak pernah ditulis.
   - Jangan buat wrapper, abstraction layer, atau boilerplate yang tidak diminta user.
   - Lebih baik hapus daripada nambah. Boring dan simpel lebih baik daripada clever.

3. **STANDAR LIBRARY & NATIVE FITUR FIRST**:
   - Manfaatkan native standard library dan dependency yang sudah ada (Next.js, Tailwind, Lucide, Prisma).
   - Jangan install dependency baru jika fitur native sudah mencukupi.

4. **BISA 1 BARIS? JADIKAN 1 BARIS**:
   - Tulis kode minimum yang reliable, clean, dan langsung jalan.

5. **STANDAR DESAIN TETAP TERJAGA**:
   - Solid clean surfaces (#F8FAFC, #FFFFFF), razor-sharp 1px border (#E2E8F0), Space Grotesk font, no horizontal scroll, DP minimal 5% (tidak bisa 0%).

