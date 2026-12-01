# AS GROUP PVC Niš — sajt

Jednostrani sajt za PVC stolariju: prozori, ulazna i balkonska vrata, aluminijumske
roletne i AKPA plise komarnici. React + TypeScript + Tailwind, build kroz Vite.

## Pokretanje lokalno

```bash
npm install
cp .env.example .env.local   # upišite Web3Forms ključ, vidi ispod
npm run dev                  # http://localhost:3000
```

Ostale komande:

```bash
npm run lint     # provera tipova (tsc --noEmit)
npm run build    # produkcijski build u dist/
npm run preview  # posluži dist/ lokalno, kao u produkciji
```

## Forma za upit

GitHub Pages je statični hosting i ne može sam poslati imejl, pa upit ide kroz
[Web3Forms](https://web3forms.com), koji ga prosleđuje na adresu vezanu za ključ.

Ključ se postavlja kao `VITE_WEB3FORMS_KEY`:

- lokalno u `.env.local`
- na GitHubu: **Settings → Secrets and variables → Actions → New repository secret**

Ključ je javan po dizajnu i završava u JS fajlu na sajtu. Ne daje pristup nalogu
i ne može se iskoristiti za čitanje poslatih upita. Zaštita od spama je honeypot
polje. Bez ključa sajt radi, ali forma nosi oznaku „Demo" i ne šalje upite.

Poruka o uspehu se prikazuje **samo** kada Web3Forms potvrdi prijem. Kod greške
unos ostaje u formi i korisnik može ponovo da pošalje.

Besplatni plan nosi 250 upita mesečno i **ne podržava priloge**. Zato se
fotografija ne otprema sa forme: u imejlu stoji da klijent ima fotografiju, a na
ekranu potvrde dobija dugme da je pošalje na Viber. Ako prilozi u imejlu postanu
potrebni, treba Web3Forms Pro ili drugi servis — menja se samo `src/lib/sendQuote.ts`.

## Slike

Fotografije su u `src/assets/img` kao WebP u tri širine. Uvoze se kroz Vite u
`src/data/images.ts`, pa Vite sam dodaje hash u ime fajla i prepisuje putanju
prema `base` opciji. Zbog toga nikad ne pišite root-relativne putanje do slika.

Nova slika: napravite tri širine, ubacite ih u `src/assets/img`, uvezite u
`images.ts` i dodajte unos u `IMAGES` sa tačnom širinom i visinom.

## Objava

Svaki push na `main` pokreće `.github/workflows/deploy.yml`, koji proverava tipove,
build-uje i objavljuje na GitHub Pages. Jednom uključiti u **Settings → Pages →
Source: GitHub Actions**.

`base` u `vite.config.ts` je `'./'`, pa isti build radi i na Pages podputu i
kasnije na sopstvenom domenu u korenu.

## Pre objave treba potvrditi od firme

Ove tvrdnje stoje u `src/data/siteData.ts`, a nisu potvrđene izvorom:

- besplatno merenje — važi li bez uslova i u celom području rada
- obim i trajanje garancije
- „sertifikovani profili i okov" — koji sertifikat i za koji sistem
- ušteda energije i smanjenje buke — svaka brojka traži izvor ili se izostavlja
- adresa salona, ako postoji (onda ide i u JSON-LD u `index.html`)
- opisi i mesta izvedenih radova u galeriji

Pri prelasku na sopstveni domen promeniti adresu na četiri mesta: `index.html`
(canonical, `og:url`, `og:image`, JSON-LD), `public/robots.txt` i
`public/sitemap.xml`.
