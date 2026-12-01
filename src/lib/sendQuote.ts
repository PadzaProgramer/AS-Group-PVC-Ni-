/**
 * Slanje upita sa forme.
 *
 * GitHub Pages je statični hosting — nema server koji bi poslao imejl, pa upit
 * ide kroz Web3Forms, koji ga prosleđuje na adresu vezanu za pristupni ključ.
 *
 * Ključ JESTE javan i to je po dizajnu: Web3Forms ključevi su namenjeni da stoje
 * u HTML-u na klijentu. Ne daje pristup nijednom nalogu i ne može se zloupotrebiti
 * za čitanje poslatih upita. Zaštita od spama je honeypot polje `botcheck`.
 *
 * Zamena servisa: promenite samo ENDPOINT i telo u `buildPayload`.
 */

const ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Pristupni ključ se postavlja kao VITE_WEB3FORMS_KEY u okruženju za build.
 * Lokalno: .env.local — na GitHubu: Settings → Secrets and variables → Actions.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? '';

export interface QuotePayload {
  referenceCode: string;
  categories: string[];
  fullName: string;
  phone: string;
  location: string;
  dimensions: string;
  /** Samo ime fajla — sadržaj se ne šalje; klijent fotografiju šalje na Viber. */
  attachmentName?: string;
}

export type SendResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'network' | 'rejected'; message: string };

const buildPayload = (quote: QuotePayload) => ({
  access_key: ACCESS_KEY,
  subject: `Novi upit sa sajta — ${quote.referenceCode} — ${quote.location}`,
  from_name: 'Sajt AS GROUP PVC',
  // Da odgovor sa imejla ide klijentu nije moguće jer ne tražimo njegov imejl;
  // kontakt je telefon, pa ga stavljamo prvi u telu poruke.
  'Broj upita': quote.referenceCode,
  'Ime i prezime': quote.fullName,
  Telefon: quote.phone,
  'Mesto ugradnje': quote.location,
  Proizvodi: quote.categories.join(', '),
  'Dimenzije / opis': quote.dimensions || '(nije popunjeno)',
  Fotografija: quote.attachmentName
    ? `Klijent ima fotografiju "${quote.attachmentName}" — stiže na Viber`
    : '(nema)',
  botcheck: '',
});

export const isQuoteSendingConfigured = (): boolean => ACCESS_KEY.length > 0;

export async function sendQuote(quote: QuotePayload): Promise<SendResult> {
  if (!isQuoteSendingConfigured()) {
    return {
      ok: false,
      reason: 'not-configured',
      message:
        'Slanje upita još nije podešeno na ovom sajtu. Pozovite nas ili pišite na Viber.',
    };
  }

  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildPayload(quote)),
    });
  } catch {
    return {
      ok: false,
      reason: 'network',
      message:
        'Upit nije poslat — izgleda da nema internet veze. Probajte ponovo ili nas pozovite.',
    };
  }

  // Poruku o uspehu prikazujemo isključivo kada servis potvrdi prijem.
  let body: { success?: boolean; message?: string } = {};
  try {
    body = await response.json();
  } catch {
    // Servis je vratio nešto što nije JSON — tretiramo kao neuspeh.
  }

  if (!response.ok || body.success !== true) {
    return {
      ok: false,
      reason: 'rejected',
      message:
        'Upit nije mogao biti poslat. Probajte ponovo, ili nas pozovite — odgovaramo odmah.',
    };
  }

  return { ok: true };
}

/** Referentni broj koji vidi i klijent i firma u imejlu. */
export const createReferenceCode = (): string => {
  const now = new Date();
  const stamp = `${String(now.getDate()).padStart(2, '0')}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AS-${stamp}-${rand}`;
};
