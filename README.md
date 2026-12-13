# JawaLens — Astro Website (`jawalens.github.io`)

Proyek website resmi **JawaLens** (Aplikasi Augmented Reality Transliterasi Aksara Jawa) yang telah dimigrasikan ke **Astro** dengan URL bersih tanpa `.html` serta siap deploy otomatis ke **GitHub Pages**.

## Pengembangan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321` di browser.

## Build Produksi

```bash
npm run build
npm run preview
```

## Deploy ke GitHub Pages

1. Push seluruh isi folder ini ke branch `main` di repositori `jawalens.github.io`.
2. Di GitHub repository, buka **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan otomatis mem-build dan men-deploy situs ke `https://jawalens.github.io/`.
