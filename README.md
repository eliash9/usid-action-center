# USID Action Center

Prototipe frontend untuk demo Collection Intelligence selama dua menit. Aplikasi ini adalah add-on konseptual; tidak menggantikan core koperasi.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi: `npm run build`  
Uji rule engine dan workflow: `npm test`

## Skenario demo (±2 menit)

1. Buka layar awal: KPI dan antrean dihitung dari data simulasi deterministik.
2. Klik **A-102** (sudah terpilih saat awal) untuk melihat dua keterlambatan dan pembayaran sebagian sebagai bukti.
3. Sebagai **Supervisor**, pilih AO lalu klik **Verifikasi & tugaskan**.
4. Aplikasi berpindah ke peran AO secara simulatif. AO hanya melihat kasus yang ditugaskan kepadanya.
5. Klik **Mulai tindak lanjut**, isi hasil, lalu **Simpan & tandai selesai**. Status, KPI, dan audit trail berubah.
6. Gunakan **Reset demo** dan konfirmasi untuk kembali ke kondisi awal. Status tersimpan di `localStorage` sehingga tetap ada saat reload sampai direset.

## Batasan dan arah integrasi

Seluruh anggota, rekening, saldo pembiayaan, dan riwayat adalah data sintetis. Aturan sinyal hanya ilustrasi, bukan prediksi gagal bayar atau keputusan pembiayaan. Tidak ada autentikasi, backend, transaksi, pengiriman pesan, atau koneksi database.

Integrasi produksi yang aman perlu API read-only terotorisasi, isolasi tenant/cabang, RBAC server-side, audit log permanen, persetujuan manusia, dan minimisasi data. Repository dummy, rule engine, dan workflow dipisahkan agar dapat diganti bertahap tanpa menyentuh UI.
