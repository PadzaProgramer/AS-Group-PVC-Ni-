/**
 * Slanje upita bez ijednog spoljnog servisa.
 *
 * Sajt stoji na GitHub Pages — statični hosting, nema servera koji bi poslao
 * imejl. Umesto da se oslanjamo na servis posrednik (koji traži ključ, nalog
 * ili potvrdu adrese, i može da istekne ili promeni uslove), forma sastavi
 * poruku i otvori je u Viberu na broj firme. Kupac samo pritisne „Pošalji".
 *
 * Nema ključeva, naloga, ni zavisnosti koje mogu da prestanu da rade.
 */

import { CONTACT } from '../data/siteData';

export interface QuotePayload {
  referenceCode: string;
  categories: string[];
  fullName: string;
  phone: string;
  location: string;
  dimensions: string;
  attachmentName?: string;
}

/** Tekst poruke koji kupac šalje firmi — isti za Viber, kopiranje i imejl. */
export function buildQuoteMessage(quote: QuotePayload): string {
  const redovi = [
    `Upit sa sajta — ${quote.referenceCode}`,
    '',
    `Ime: ${quote.fullName}`,
    `Telefon: ${quote.phone}`,
    `Mesto ugradnje: ${quote.location}`,
    `Proizvodi: ${quote.categories.join(', ')}`,
  ];

  if (quote.dimensions) {
    redovi.push(`Dimenzije / opis: ${quote.dimensions}`);
  }
  if (quote.attachmentName) {
    redovi.push('', 'Fotografiju šaljem u sledećoj poruci.');
  }

  return redovi.join('\n');
}

/**
 * Otvara Viber sa već sastavljenom porukom.
 *
 * Viber ne prima broj primaoca i tekst u istom linku na svim platformama, pa
 * koristimo `viber://forward`, gde kupac bira AS GROUP iz liste kontakata —
 * to radi i na Androidu i na iPhoneu.
 */
export function openViberWithMessage(message: string): void {
  window.location.href = `viber://forward?text=${encodeURIComponent(message)}`;
}

/** Rezerva za desktop bez Vibera: otvara podrazumevani program za imejl. */
export function buildMailtoHref(quote: QuotePayload, message: string): string {
  const naslov = `Upit sa sajta — ${quote.referenceCode} — ${quote.location}`;
  return `${CONTACT.emailHref}?subject=${encodeURIComponent(naslov)}&body=${encodeURIComponent(message)}`;
}

/** Referentni broj koji kupac i firma vide u istoj poruci. */
export const createReferenceCode = (): string => {
  const now = new Date();
  const stamp = `${String(now.getDate()).padStart(2, '0')}${String(now.getMonth() + 1).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AS-${stamp}-${rand}`;
};
