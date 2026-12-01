/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Web3Forms pristupni ključ; vidi src/lib/sendQuote.ts. */
  readonly VITE_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
