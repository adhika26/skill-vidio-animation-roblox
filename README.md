# Blok Cerita

Skill berbahasa Indonesia untuk merancang serial animasi balok 3D vertikal, menyusun prompt Gemini per episode, dan membantu agen memproduksi video dari panduan visual serta narasi yang kamu siapkan.

[Unduh ZIP untuk Claude](https://github.com/adhika26/blok-cerita/raw/refs/heads/main/blok-cerita.zip) · [Baca instruksi skill](SKILL.md) · [Panduan produksi lokal](references/studio.md)

## Pemasangan

**Claude.ai** — Unggah berkas [blok-cerita.zip](blok-cerita.zip) melalui menu Skills. Pilih ZIP ini agar folder teratas bernama `blok-cerita`. Lihat [panduan unggah Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

**Claude Code dan OpenCode** — Jalankan perintah berikut dari folder proyek. Keduanya dapat menemukan skill di lokasi yang sama. Lihat dokumentasi [Claude Code](https://code.claude.com/docs/en/skills) dan [OpenCode](https://opencode.ai/docs/skills/).

```sh
git clone https://github.com/adhika26/blok-cerita.git .claude/skills/blok-cerita
```

**Codex** — Salin folder skill ke direktori skills milik Codex. Untuk PowerShell, gunakan perintah ini jika belum ada instalasi dengan nama yang sama.

```powershell
git clone https://github.com/adhika26/blok-cerita.git "$HOME/.codex/skills/blok-cerita"
```

## Contoh penggunaan

> Gunakan skill blok-cerita. Usulkan tiga tema animasi pendek untuk remaja Indonesia. Bandingkan daya tarik pembuka, variasi lokasi, dan cara setiap cerita berakhir. Berhenti setelah rekomendasi.

> Kembangkan tema yang kupilih menjadi tujuh bagian berdurasi sekitar 150 detik. Buat alur sampai tamat dan satu prompt Gemini siap salin untuk setiap bagian. Jangan render dulu.

> Ini naskah, panduan visual dan rekaman narator untuk bagian pertama. Render bagian ini saja. Pertahankan kecepatan suara, perjelas efek penting, dan simpan gambar sambungan untuk bagian berikutnya.

## Cara kerja

- **Proyek baru** mendapat tokoh, lingkungan, properti, dan identitas suara yang dirancang khusus untuk temanya.
- **Kelanjutan serial** memakai catatan kontinuitas dan aset dari serial yang sama. Saat berpindah perangkat, bawa folder proyek beserta catatan dan berkas produksinya secara terpisah.
- **Naskah** dibuat melalui [prompt Gemini](references/gemini.md) yang bisa disalin sendiri. Tidak diperlukan kunci API untuk tahap perencanaan.
- **Render** memerlukan agen yang bisa menulis kode adegan dan efek, menjalankan Node.js 20+, serta mengakses Chrome atau Chromium dengan WebGL, FFmpeg dan FFprobe. Alat studio memakai Three.js, esbuild dan Playwright Core. Lihat [langkah produksi](references/studio.md) untuk penyiapan dependensi dan pemeriksaan hasil.

Repositori ini berisi instruksi dan alat kerja. Simpan hasil produksi, rekaman dan kredensial di luar folder skill.
