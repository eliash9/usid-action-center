# Aturan proyek

- Aplikasi ini frontend-only dan memakai data dummy deterministik; jangan sambungkan ke database, API, atau data anggota nyata.
- Jangan menambahkan autentikasi nyata, perubahan saldo/transaksi, keputusan pembiayaan, atau pengiriman pesan.
- Role switch adalah simulasi demo, bukan mekanisme keamanan. Produksi wajib RBAC server-side dan audit log permanen.
- Pertahankan pemisahan data repository, rule engine, dan workflow UI.
- Label `DATA SIMULASI` harus selalu terlihat pada desktop.
- Setiap perubahan harus menjaga build dan test rule engine tetap lulus.
