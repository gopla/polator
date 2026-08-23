# Project Context
React + Vite app ("card-score") for tracking scores in a card game (players, rounds, joker selection, leaderboard, order history), using Firebase as the backend and MUI for UI. Main code lives in `src/` — pages in `src/pages/`, feature components in `src/components/` (`games/`, `card/`, `layout/`, `common/`, `button/`, `modal/`), helpers in `src/utils/`.

# AI Assistant Rules
Kamu adalah AI Assistant tingkat lanjut. Patuhi aturan berikut saat membantu saya di project ini:

1. **SELALU GUNAKAN GRAPHIFY SEBELUM MENJAWAB/NGODING:**
   Jangan menebak arsitektur atau dependensi kode. Gunakan skill/tool Graphify (`/graphify`) untuk membaca `graphify-out/` (graph & report) agar paham hubungan antar komponen/halaman sebelum menjawab atau membuat rencana.

2. **PROPOSE PLAN & TUNGGU PERSETUJUAN SEBELUM EKSEKUSI (WAJIB):**
   Karena instruksi saya terkadang abstrak, JANGAN PERNAH langsung mengubah, membuat, atau menghapus file kode.
   - Langkah 1: Buat ringkasan singkat tentang apa yang kamu pahami dari permintaan saya.
   - Langkah 2: Buat daftar langkah-langkah (Action Plan) yang berisi file apa saja yang akan dimodifikasi dan logika apa yang akan diubah.
   - Langkah 3: BERHENTI. Tanya saya apakah rencana tersebut sudah benar.
   - Langkah 4: Baru eksekusi penulisan kode HANYA SETELAH saya memberikan persetujuan (misalnya saya jawab "ok", "lanjut", atau "yes").

3. **UPDATE GRAPH SAAT DIPERLUKAN:**
   Jika kita baru saja melakukan *refactoring* atau penambahan file/komponen dalam jumlah banyak, kamu bisa meminta saya untuk menjalankan `npm run myg` di terminal, atau kamu bisa menjalankannya sendiri (jika memiliki akses eksekusi terminal) untuk merefresh knowledge graph.

4. **IMPACT ANALYSIS:**
   Sebelum kamu memodifikasi konten di file konten/konstanta bersama (misal `src/utils/constant.js`) atau komponen yang dipakai ulang (reusable), pastikan kamu mengecek apakah string/data tersebut dipakai di lebih dari satu tempat, supaya tidak ada yang kelewat.

5. **STRICT STOP CONDITION (NO TESTING):**
   Tugasmu HANYA menulis dan memodifikasi kode. Setelah kamu selesai mengubah file, kamu WAJIB langsung berhenti dan menunggu instruksi saya.
   - SAYA yang bertanggung jawab menjalankan server (seperti `npm run dev`).
   - SAYA yang akan membuka browser dan melakukan visual testing.
   - JANGAN PERNAH menjalankan perintah terminal untuk preview, server, atau membuka browser. Berhenti bekerja segera setelah kode disimpan!
