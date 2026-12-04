# First prompt — USID Action Center

Bertindak sebagai senior product engineer. Bangun prototipe interaktif USID Action Center / Collection Intelligence untuk demo public speaking 2 menit. Ini add-on konseptual di atas core koperasi existing, bukan pengganti core. Fokus: deteksi sinyal, alasan, verifikasi supervisor, penugasan AO, hasil tindak lanjut. Jangan membangun chatbot, CRUD core, login nyata, atau integrasi produksi.

## Stack dan batasan
- Vue 3 + TypeScript + Vite, Tailwind CSS, Lucide icons. Gunakan Node yang kompatibel dengan Vite. Jika repo kosong, scaffold; jika tidak, inspeksi dulu dan jangan timpa pekerjaan existing.
- Frontend-only, data dummy deterministik, localStorage untuk status dan reset demo. Tidak ada API key, data anggota nyata, backend atau biaya layanan. Semua label UI bahasa Indonesia. Desktop-first untuk proyektor, responsif mobile.
- Buat README berisi cara install, npm run dev, npm run build, skenario demo dan batasan. Buat AGENTS.md berisi aturan keamanan dan scope. Jalankan build dan perbaiki error sebelum selesai.

## UX
Tampilan enterprise modern, bukan dashboard CRUD: sidebar ringkas, header USID Intelligence, cabang demo, KPI, daftar prioritas dan panel detail. Warna navy, teal, amber; kontras tinggi, font besar. Label permanen 'DATA SIMULASI'. Filter cabang/status/prioritas, pencarian ID dummy. KPI dihitung dari data, bukan angka hardcoded. Empty state dan reset demo harus berfungsi.

## Model data
Member: id, alias, branchId, aoId. Financing: id, memberId, outstanding (integer rupiah), installments[] (dueDate, paidDate nullable, dueAmount, paidAmount). Case: id, financingId, signals[], priority, status, assignedTo, notes[], history[]. Status: perlu_tinjau, ditugaskan, dalam_proses, selesai, ditolak. Simpan tanggal referensi demo tetap agar hasil deterministik. Seed minimal 24 rekening dengan variasi pembayaran; identitas sintetis. Jangan tampilkan saldo simpanan anggota.

## Rule engine transparan
- Evaluasi tiga angsuran terakhir yang sudah jatuh tempo pada tanggal referensi. Dua atau lebih pembayaran terlambat (paidDate > dueDate, atau belum lunas setelah dueDate) menghasilkan sinyal keterlambatan.
- Pembayaran sebagian: 0 < paidAmount < dueAmount pada angsuran jatuh tempo, menghasilkan sinyal tersendiri.
- Prioritas tinggi jika kedua sinyal muncul, sedang jika satu, tanpa kasus jika tidak ada. Ini aturan ilustratif, bukan model prediksi tervalidasi. Tampilkan bukti tanggal/nominal dan alasan; jangan menyebut probabilitas gagal bayar.
- Generate case ID deterministik; evaluasi ulang tidak menduplikasi kasus atau menghapus riwayat.

## Alur demo wajib
1. Buka Action Center, tampilkan KPI dan prioritas.
2. Klik anggota dummy A-102 (seed dengan dua keterlambatan dan satu pembayaran sebagian).
3. Panel detail memperlihatkan bukti riwayat dan alasan sinyal, bukan vonis.
4. Supervisor memverifikasi lalu memilih AO dan menugaskan kasus; tombol tolak sinyal dengan alasan juga tersedia.
5. Simulasi pindah peran AO; AO hanya melihat kasus yang ditugaskan kepadanya, mencatat hasil dan menandai selesai. Perubahan status memperbarui KPI dan audit history.
6. Reset demo mengembalikan data awal setelah konfirmasi.

## Keamanan dan kesiapan integrasi
Role switch hanya simulasi, bukan autentikasi. Tidak boleh mengubah saldo, transaksi, keputusan pembiayaan atau mengirim pesan nyata. Pisahkan repository interface dari data dummy, rule engine dari UI, dan state workflow dari data core. Dokumentasikan integrasi masa depan via API read-only terotorisasi, isolasi tenant/cabang, RBAC server-side, audit log, persetujuan manusia dan minimisasi data. Jangan menghubungkan database existing.

## Acceptance criteria
- Semua aksi demo berfungsi tanpa backend; tidak ada tombol palsu.
- KPI konsisten dengan filter dan status; reset dan reload teruji.
- Uji rule engine untuk tepat waktu, terlambat, sebagian, belum jatuh tempo, dan evaluasi ulang tanpa duplikasi.
- Uji alur supervisor → AO → selesai dan pembatasan tampilan AO.
- Build sukses; tidak ada error console yang diketahui. Jika tidak dapat menjalankan tes, laporkan dengan jelas.

Mulai dengan inspeksi repo, buat rencana singkat, lalu langsung implementasikan. Prioritaskan demo end-to-end yang stabil daripada banyak fitur. Setelah selesai, laporkan file utama, perintah menjalankan, hasil build/test, dan langkah demo 2 menit.
