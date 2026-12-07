# Website CV + GET API

Project ini dibuat dari file CV yang diberikan dan diubah menjadi HTML, CSS, dan JavaScript agar bisa dipublikasikan melalui GitHub Pages. Backend Express disediakan untuk menjalankan endpoint GET API ketika project dijalankan secara lokal atau di hosting Node.js.

## Struktur folder

```text
portfolio_cv_github/
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
└── data/
    └── cv.json
```

## Menjalankan website dan API di komputer

1. Install Node.js.
2. Buka folder project di VS Code.
3. Buka Terminal.
4. Jalankan `npm install`.
5. Jalankan `npm start`.
6. Buka website: http://localhost:3000
7. Uji endpoint GET API: http://localhost:3000/api/cv

Gunakan Postman:
- Method: GET
- URL: `http://localhost:3000/api/cv`
- Klik Send
- Hasil yang diharapkan: status `200 OK` dan data CV dalam JSON.

## Upload ke GitHub

1. Buat repository baru di GitHub.
2. Upload seluruh isi folder project ini (bukan hanya file ZIP).
3. Commit perubahan.
4. Untuk menampilkan website, buka Settings > Pages.
5. Pada Build and deployment, pilih Deploy from a branch.
6. Pilih branch `main` dan folder `/ (root)`, lalu Save.

GitHub Pages hanya menjalankan file statis (HTML/CSS/JavaScript). File `server.js` dan endpoint Express `/api/cv` tidak berjalan di GitHub Pages. Untuk menguji endpoint Express, jalankan secara lokal dengan Node.js atau deploy project ke layanan hosting Node.js. Di GitHub Pages, data JSON statis tetap bisa diakses melalui alamat `https://USERNAME.github.io/NAMA-REPOSITORY/data/cv.json`.

## Mengubah data CV

Edit file `data/cv.json`. Website dan endpoint Express akan membaca data dari file tersebut.

## Menambahkan foto

Buat folder `assets`, letakkan foto dengan nama `profile.jpg`, lalu pastikan nilai `"foto"` pada `data/cv.json` adalah `"assets/profile.jpg"`. Jika foto belum ditambahkan, website menampilkan ilustrasi inisial sebagai pengganti.

## Catatan privasi

File CV berisi informasi pribadi seperti alamat, nomor telepon, email, dan NIM sesuai file sumber yang diberikan. Sebelum membuat repository menjadi Public, pastikan pemilik data memang setuju membagikan informasi tersebut secara terbuka.
