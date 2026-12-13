# Moviepedia

**Live:** https://moviepedia-zeta.vercel.app

Katalog film & serial TV berbahasa Indonesia, dibangun dengan Next.js 16 (App Router) dan data dari [TMDB](https://www.themoviedb.org/). Cari judul, jelajahi berdasarkan genre/tahun/rating, simpan watchlist, dan tonton **trailer resmi** dari YouTube.

> Moviepedia tidak menghosting video film/serial. Yang tersedia hanya metadata katalog dan embed trailer resmi (YouTube).

## Fitur

- **Beranda** dengan hero carousel judul trending dan baris rekomendasi (film populer, serial populer, rating tertinggi, segera tayang).
- **Jelajahi** dengan filter genre, tahun, urutan (populer / rating / terbaru), dan paginasi.
- **Pencarian** multi (film + serial) dengan paginasi.
- **Detail film/serial**: sinopsis, rating, durasi/musim, genre, pemain, rekomendasi mirip, dan modal trailer resmi YouTube (`youtube-nocookie.com`).
- **Watchlist** tersimpan di `localStorage` — tanpa akun, tanpa database.
- **Mode demo**: situs tetap jalan tanpa API key menggunakan data contoh.
- UI gelap responsif, SEO metadata, `robots.txt`, `sitemap.xml`, dan endpoint `/api/health`.

## Menjalankan secara lokal

Prasyarat: Node.js 20+ dan npm.

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Buka http://localhost:3000.

### Mode demo vs data asli

Tanpa kredensial TMDB, aplikasi otomatis memakai data contoh (ada banner "Mode demo aktif"). Untuk data asli:

1. Buat akun TMDB lalu ambil API key di https://www.themoviedb.org/settings/api
2. Isi salah satu variabel di `.env.local`:

```bash
# Opsi 1 — API Key v3
TMDB_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Opsi 2 — Read Access Token v4 (Bearer)
TMDB_ACCESS_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# URL publik situs (untuk sitemap/OG)
NEXT_PUBLIC_SITE_URL=https://moviepedia.example.com
```

3. Restart dev server. Banner demo akan hilang dan katalog memakai data TMDB.

## Build produksi

```bash
npm run build
npm run start   # default port 3000, ubah dengan PORT=8080
```

## Deploy

### Vercel (paling mudah)

1. Import repo ini di https://vercel.com/new
2. Tambahkan environment variable `TMDB_API_KEY` (atau `TMDB_ACCESS_TOKEN`) dan `NEXT_PUBLIC_SITE_URL`
3. Deploy

### VPS (Ubuntu + Nginx + PM2)

```bash
# di VPS
sudo apt update && sudo apt install -y nginx git
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm i -g pm2

git clone https://github.com/<username>/moviepedia.git /var/www/moviepedia
cd /var/www/moviepedia
npm ci
cp .env.example .env.local   # lalu isi TMDB_API_KEY & NEXT_PUBLIC_SITE_URL
npm run build
pm2 start npm --name moviepedia -- start
pm2 save && pm2 startup
```

Contoh konfigurasi Nginx (`/etc/nginx/sites-available/moviepedia`):

```nginx
server {
    listen 80;
    server_name moviepedia.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Aktifkan lalu pasang HTTPS:

```bash
sudo ln -s /etc/nginx/sites-available/moviepedia /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d moviepedia.example.com
```

## Struktur proyek

```
app/
  page.tsx              # beranda
  jelajahi/page.tsx     # katalog + filter
  cari/page.tsx         # pencarian
  film/[id]/page.tsx    # detail film
  serial/[id]/page.tsx  # detail serial
  watchlist/page.tsx    # watchlist (localStorage)
  api/health/route.ts   # health check
components/             # header, kartu, carousel, trailer, dll.
lib/
  tmdb.ts               # client TMDB + fallback demo
  demo-data.ts          # data contoh
  types.ts              # tipe bersama
```

## Lisensi & atribusi

Kode dirilis di bawah [MIT](LICENSE).

Data film dan serial berasal dari TMDB. Produk ini menggunakan API TMDB namun tidak didukung atau disertifikasi oleh TMDB. Trailer diputar dari kanal resmi YouTube melalui embed.
