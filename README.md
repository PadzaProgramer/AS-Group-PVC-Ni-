# AS GROUP PVC Niš — sajt

Jednostrani sajt za PVC stolariju: prozori, ulazna i balkonska vrata, aluminijumske
roletne i AKPA plise komarnici. React + TypeScript + Tailwind, build kroz Vite.

## Pokretanje lokalno

```bash
npm install
npm run dev                  # http://localhost:3000
```

Ostale komande:

```bash
npm run lint     # provera tipova (tsc --noEmit)
npm run build    # produkcijski build u dist/
npm run preview  # posluži dist/ lokalno, kao u produkciji
```

## Forma za upit

GitHub Pages je statični hosting i ne može sam poslati imejl. Umesto servisa
posrednika, forma sastavi poruku i otvori je u Viberu na broj firme — kupac
samo pritisne „Pošalji".

**Nema ključeva, naloga ni spoljnih servisa.** Nema šta da istekne, da promeni
uslove ili da prestane da radi. Nema ni mesečnog ograničenja broja upita.

Ekran potvrde ne tvrdi da je upit primljen, jer u tom trenutku još nije poslat.
Pokazuje tekst poruke, dugme za kopiranje, dugme za ponovno otvaranje Vibera i
imejl rezervu za uređaje bez Vibera.

Fotografije kupac šalje kao sledeću poruku u Viberu; ako je priložio fajl u
formi, poruka to i najavljuje.

Sve je u `src/lib/sendQuote.ts` — tekst poruke, Viber link i imejl rezerva.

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
