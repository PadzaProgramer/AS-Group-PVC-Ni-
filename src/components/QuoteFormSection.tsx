import React, { useEffect, useRef, useState } from 'react';
import {
  createReferenceCode,
  isQuoteSendingConfigured,
  sendQuote,
} from '../lib/sendQuote';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  FileImage,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Ruler,
  Trash2,
  Upload,
} from 'lucide-react';
import { CONTACT, QUOTE_CATEGORIES, QuoteCategory } from '../data/siteData';

interface QuoteFormSectionProps {
  selectedCategories: QuoteCategory[];
  onToggleCategory: (category: QuoteCategory) => void;
  onResetCategories: (categories: QuoteCategory[]) => void;
  selectionSignal: number;
}

interface FormValues {
  fullName: string;
  phone: string;
  location: string;
  dimensions: string;
}

interface FormErrors {
  categories?: string;
  fullName?: string;
  phone?: string;
  location?: string;
  dimensions?: string;
  file?: string;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_PREFIXES = ['image/'];
const ALLOWED_EXACT_TYPES = ['application/pdf'];

function validateSerbianPhone(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Broj telefona je obavezan kako bismo mogli da vas kontaktiramo.';
  }
  const allowedCharsRegex = /^[+\d\s()/-]+$/;
  if (!allowedCharsRegex.test(trimmed)) {
    return 'Broj telefona može sadržati samo cifre, razmake i znak +.';
  }
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return 'Unesite ispravan broj telefona (npr. 065 212 0972 ili +381 65 212 0972).';
  }
  return undefined;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const QuoteFormSection: React.FC<QuoteFormSectionProps> = ({
  selectedCategories,
  onToggleCategory,
  onResetCategories,
  selectionSignal,
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    location: '',
    dimensions: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    categories: QuoteCategory[];
    fullName: string;
    phone: string;
    location: string;
    dimensions: string;
    fileName?: string;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Honeypot: pravi korisnik ga nikad ne vidi ni ne popuni.
  const [botcheck, setBotcheck] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // When a user clicks a product CTA or gallery CTA, jump back to step 1 and clear previous submission
  useEffect(() => {
    if (selectionSignal > 0) {
      setSubmittedRef(null);
      setStep(1);
      setErrors((prev) => ({ ...prev, categories: undefined }));
    }
  }, [selectionSignal]);

  // Clean up object URL for uploaded image preview
  useEffect(() => {
    if (!attachedFile || !attachedFile.type.startsWith('image/')) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(attachedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [attachedFile]);

  const validateField = (
    name: keyof FormValues,
    value: string
  ): string | undefined => {
    const trimmed = value.trim();
    switch (name) {
      case 'fullName':
        if (!trimmed) {
          return 'Unesite vaše ime i prezime.';
        }
        if (trimmed.length < 2) {
          return 'Ime i prezime mora imati najmanje 2 karaktera.';
        }
        return undefined;
      case 'phone':
        return validateSerbianPhone(value);
      case 'location':
        if (!trimmed) {
          return 'Unesite naselje ili mesto u Nišu i okolini.';
        }
        if (trimmed.length < 2) {
          return 'Lokacija mora imati najmanje 2 karaktera.';
        }
        return undefined;
      case 'dimensions':
        if (trimmed.length > 1000) {
          return 'Opis može imati najviše 1000 karaktera.';
        }
        return undefined;
      default:
        return undefined;
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormValues;
    setValues((prev) => ({ ...prev, [fieldName]: value }));

    if (touched[fieldName] || errors[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: validateField(fieldName, value),
      }));
    }
  };

  const handleInputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormValues;
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    setErrors((prev) => ({
      ...prev,
      [fieldName]: validateField(fieldName, value),
    }));
  };

  const handleCategoryClick = (category: QuoteCategory) => {
    onToggleCategory(category);
    setErrors((prev) => ({ ...prev, categories: undefined }));
  };

  const processFile = (file: File | null) => {
    if (!file) return;

    const isAllowedType =
      ALLOWED_MIME_PREFIXES.some((prefix) => file.type.startsWith(prefix)) ||
      ALLOWED_EXACT_TYPES.includes(file.type);

    if (!isAllowedType) {
      setErrors((prev) => ({
        ...prev,
        file: 'Podržani su samo formati slika (JPG, PNG, WEBP) ili PDF dokumenti.',
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        file: 'Fajl je prevelik. Maksimalna dozvoljena veličina je 10 MB.',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, file: undefined }));
    setAttachedFile(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    processFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    processFile(file);
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
    setErrors((prev) => ({ ...prev, file: undefined }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateStep1 = (): boolean => {
    const nextErrors: FormErrors = {};
    if (selectedCategories.length === 0) {
      nextErrors.categories =
        'Izaberite najmanje jednu vrstu stolarije za koju želite ponudu.';
    }
    const dimError = validateField('dimensions', values.dimensions);
    if (dimError) {
      nextErrors.dimensions = dimError;
    }
    setErrors((prev) => ({ ...prev, ...nextErrors }));
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const step1Valid = validateStep1();
    const fullNameError = validateField('fullName', values.fullName);
    const phoneError = validateField('phone', values.phone);
    const locationError = validateField('location', values.location);

    setTouched({
      fullName: true,
      phone: true,
      location: true,
      dimensions: true,
    });

    const step2Errors: FormErrors = {
      fullName: fullNameError,
      phone: phoneError,
      location: locationError,
    };

    setErrors((prev) => ({
      ...prev,
      ...step2Errors,
    }));

    if (!step1Valid) {
      setStep(1);
      return;
    }

    if (fullNameError || phoneError || locationError) {
      return;
    }

    // Honeypot je popunjen -> bot. Pravimo se da je sve u redu i ne saljemo nista.
    if (botcheck.trim() !== '') {
      return;
    }

    const code = createReferenceCode();
    const summary = {
      categories: [...selectedCategories],
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      location: values.location.trim(),
      dimensions: values.dimensions.trim(),
      fileName: attachedFile?.name,
    };

    setIsSubmitting(true);
    setSubmitError(null);

    const result = await sendQuote({
      referenceCode: code,
      categories: summary.categories,
      fullName: summary.fullName,
      phone: summary.phone,
      location: summary.location,
      dimensions: summary.dimensions,
      attachmentName: summary.fileName,
    });

    setIsSubmitting(false);

    if (!result.ok) {
      // Unos ostaje netaknut da korisnik moze da proba ponovo bez ponovnog kucanja.
      setSubmitError(result.message);
      return;
    }

    // Ekran potvrde se prikazuje samo kada je servis potvrdio prijem.
    setSubmittedRef(code);
    setSubmittedSummary(summary);
  };

  const handleResetForm = () => {
    setSubmittedRef(null);
    setSubmittedSummary(null);
    setSubmitError(null);
    setBotcheck('');
    setStep(1);
    setValues({
      fullName: '',
      phone: '',
      location: '',
      dimensions: '',
    });
    setErrors({});
    setTouched({});
    handleRemoveFile();
    onResetCategories(['PVC prozori']);
  };

  return (
    <section
      id="ponuda"
      className="bg-[#F4F6F8] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info & Direct Promise Panel */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#0088CC]">
              Besplatna ponuda
            </p>
            <h2
              ref={formHeadingRef}
              className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#0F2C59]"
            >
              Zatražite besplatnu ponudu ili zakažite merenje
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#4A4E54]">
              Ostavite svoje podatke i okvirne dimenzije (ili priložite
              fotografiju skice), a mi ćemo vam se javiti sa konkretnom ponudom
              u najkraćem roku.
            </p>

            {/* Architectural Navy Direct Contact Card */}
            <div className="mt-8 rounded-lg bg-[#0F2C59] p-6 sm:p-7 text-white">
              <h3 className="font-display text-[17px] font-bold text-white">
                Šta dobijate slanjem upita?
              </h3>

              <ul className="mt-5 space-y-4 text-[14.5px] text-slate-200">
                <li className="flex items-start gap-3">
                  <Ruler
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>
                    Besplatno izlaženje majstora na teren i precizno merenje u
                    Nišu i okolini.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>
                    Okvirna ponuda u najkraćem roku sa jasno iskazanim cenama i
                    rokom ugradnje.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <span>
                    Pokrivamo sve gradske opštine (Medijana, Pantelej, Palilula,
                    Crveni Krst, Niška Banja) i okolna mesta.
                  </span>
                </li>
              </ul>

              <div className="mt-7 pt-6 border-t border-white/15 space-y-3">
                <p className="text-[12.5px] font-medium text-sky-300">
                  Direktan kontakt — {CONTACT.workingHours}
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
                  <a
                    href={CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-[14px] font-semibold text-[#0F2C59] hover:bg-slate-100 transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 text-[#0088CC]" aria-hidden="true" />
                    <span>{CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={CONTACT.viberHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-white/18 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-sky-300"
                      aria-hidden="true"
                    />
                    <span>Viber poruka</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Multi-Step Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:p-9 shadow-[0_8px_30px_-18px_rgba(15,44,89,0.12)]">
              {submittedRef && submittedSummary ? (
                /* Instant Confirmation State */
                <div
                  role="status"
                  aria-live="polite"
                  className="py-2"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[12.5px] font-semibold text-emerald-700 tabular-nums">
                        Zahtev uspešno primljen · Broj upita: {submittedRef}
                      </p>
                      <h3 className="mt-1.5 font-display text-[22px] font-bold text-[#0F2C59]">
                        Hvala vam, {submittedSummary.fullName}!
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#4A4E54]">
                        Vaš zahtev za besplatnu ponudu je zabeležen. Pozvaćemo
                        vas na broj{' '}
                        <span className="font-semibold text-[#0F2C59] tabular-nums">
                          {submittedSummary.phone}
                        </span>{' '}
                        u najkraćem roku radi procene i dogovora oko termina za
                        merenje.
                      </p>
                    </div>
                  </div>

                  {/* Submitted Summary */}
                  <div className="mt-6 rounded-md border border-[#E2E8F0] bg-[#F4F6F8] p-5 space-y-3 text-[14px]">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[#64748B]">Izabrani elementi</span>
                      <span className="font-semibold text-[#0F2C59]">
                        {submittedSummary.categories.join(', ')}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#E2E8F0] pt-3">
                      <span className="text-[#64748B]">Lokacija</span>
                      <span className="font-medium text-[#1E293B]">
                        {submittedSummary.location}
                      </span>
                    </div>
                    {submittedSummary.dimensions && (
                      <div className="flex flex-col gap-1 border-t border-[#E2E8F0] pt-3">
                        <span className="text-[#64748B]">
                          Dimenzije / opis
                        </span>
                        <span className="text-[#1E293B]">
                          {submittedSummary.dimensions}
                        </span>
                      </div>
                    )}
                    {submittedSummary.fileName && (
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#E2E8F0] pt-3">
                        <span className="text-[#64748B]">Priložena skica</span>
                        <span className="font-medium text-[#0088CC]">
                          {submittedSummary.fileName}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={CONTACT.phoneHref}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#0F2C59] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#0A1F40] transition-colors tabular-nums whitespace-nowrap"
                    >
                      <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                      <span>Pozovi odmah ({CONTACT.phoneDisplay})</span>
                    </a>
                    <a
                      href={CONTACT.viberHref}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#0088CC] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#0072AC] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Pošalji sliku na Viber</span>
                    </a>
                  </div>

                  <div className="mt-5 pt-5 border-t border-[#E2E8F0] flex justify-end">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#4A4E54] hover:text-[#0F2C59] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Pošalji novi zahtev</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot: skriveno od korisnika i od citaca ekrana, botovi ga popunjavaju. */}
                  <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="botcheck">Ne popunjavajte ovo polje</label>
                    <input
                      id="botcheck"
                      name="botcheck"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={botcheck}
                      onChange={(e) => setBotcheck(e.target.value)}
                    />
                  </div>

                  {!isQuoteSendingConfigured() && (
                    <p
                      role="status"
                      className="mb-6 rounded-md border border-[#F59E0B]/40 bg-[#FFFBEB] px-4 py-3 text-[13.5px] leading-[1.6] text-[#92400E]"
                    >
                      <strong className="font-semibold">Demo:</strong> slanje upita još nije
                      podešeno na ovoj verziji sajta. Za stvaran upit pozovite{' '}
                      <a href={CONTACT.phoneHref} className="font-semibold underline underline-offset-2 tabular-nums">
                        {CONTACT.phoneDisplay}
                      </a>{' '}
                      ili pišite na Viber.
                    </p>
                  )}
                  {/* Multi-Step Indicator Bar */}
                  <div className="mb-7 pb-5 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={`inline-flex items-center gap-2 text-[13.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                          step === 1
                            ? 'text-[#0F2C59]'
                            : 'text-[#0088CC] hover:text-[#0F2C59]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[12px] tabular-nums ${
                            step === 1
                              ? 'bg-[#0F2C59] text-white'
                              : 'bg-[#0088CC]/15 text-[#0088CC]'
                          }`}
                        >
                          {step > 1 ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            '1'
                          )}
                        </span>
                        <span>Stolarija i mere</span>
                      </button>

                      <span
                        aria-hidden="true"
                        className="h-[1px] w-5 sm:w-8 bg-[#CBD5E1]"
                      />

                      <button
                        type="button"
                        onClick={handleNextStep}
                        className={`inline-flex items-center gap-2 text-[13.5px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                          step === 2
                            ? 'text-[#0F2C59]'
                            : 'text-[#64748B] hover:text-[#0F2C59]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[12px] tabular-nums ${
                            step === 2
                              ? 'bg-[#0F2C59] text-white'
                              : 'bg-[#F4F6F8] border border-[#CBD5E1] text-[#64748B]'
                          }`}
                        >
                          2
                        </span>
                        <span>Kontakt podaci</span>
                      </button>
                    </div>

                    <span className="hidden sm:inline font-mono text-[12px] text-[#64748B] tabular-nums">
                      Korak {step} / 2
                    </span>
                  </div>

                  {step === 1 ? (
                    <div className="space-y-6">
                      {/* Multi-select Product Chips */}
                      <div>
                        <label className="block text-[14px] font-semibold text-[#0F2C59]">
                          Izaberite šta vam je potrebno{' '}
                          <span className="text-red-600">*</span>
                        </label>
                        <p className="mt-1 text-[13px] text-[#64748B]">
                          Možete odabrati jednu ili više stavki.
                        </p>

                        <div
                          role="group"
                          aria-label="Izbor vrste stolarije"
                          className="mt-3 flex flex-wrap gap-2.5"
                        >
                          {QUOTE_CATEGORIES.map((category) => {
                            const isSelected =
                              selectedCategories.includes(category);
                            return (
                              <button
                                key={category}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => handleCategoryClick(category)}
                                className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-[14px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                                  isSelected
                                    ? 'border-[#0088CC] bg-[#0088CC]/10 text-[#0F2C59] font-semibold'
                                    : 'border-[#CBD5E1] bg-white text-[#4A4E54] hover:border-[#0F2C59]/40 hover:text-[#0F2C59]'
                                }`}
                              >
                                <span
                                  className={`flex h-4 w-4 items-center justify-center rounded-xs border transition-colors ${
                                    isSelected
                                      ? 'border-[#0088CC] bg-[#0088CC] text-white'
                                      : 'border-[#94A3B8] bg-white'
                                  }`}
                                >
                                  {isSelected && (
                                    <Check
                                      className="h-3 w-3 stroke-[3]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                                <span>{category}</span>
                              </button>
                            );
                          })}
                        </div>

                        {errors.categories && (
                          <p
                            role="alert"
                            className="mt-2.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                          >
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.categories}</span>
                          </p>
                        )}
                      </div>

                      {/* Dimensions Textarea */}
                      <div>
                        <label
                          htmlFor="quote-dimensions"
                          className="block text-[14px] font-semibold text-[#0F2C59]"
                        >
                          Okvirne dimenzije ili kratak opis
                        </label>
                        <textarea
                          id="quote-dimensions"
                          name="dimensions"
                          rows={3}
                          value={values.dimensions}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          placeholder="npr. 2 dvokrilna prozora 140x140 i balkonska vrata"
                          aria-invalid={Boolean(errors.dimensions)}
                          className={`mt-2 block w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#94A3B8] transition-colors ${
                            errors.dimensions
                              ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                              : 'border-[#CBD5E1] bg-white focus:border-[#0088CC]'
                          }`}
                        />
                        {errors.dimensions && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                          >
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.dimensions}</span>
                          </p>
                        )}
                      </div>

                      {/* File Upload Dropzone */}
                      <div>
                        <span className="block text-[14px] font-semibold text-[#0F2C59]">
                          Dodajte sliku otvora ili skice (opciono)
                        </span>

                        {!attachedFile ? (
                          <div
                            onDragOver={(e) => {
                              e.preventDefault();
                              setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                fileInputRef.current?.click();
                              }
                            }}
                            aria-label="Dodajte sliku otvora ili skice"
                            className={`mt-2 flex flex-col items-center justify-center rounded-md border border-dashed px-4 py-6 text-center transition-colors cursor-pointer ${
                              isDragging
                                ? 'border-[#0088CC] bg-[#0088CC]/5'
                                : errors.file
                                  ? 'border-red-400 bg-red-50/30'
                                  : 'border-[#CBD5E1] bg-[#F4F6F8]/70 hover:border-[#0088CC] hover:bg-[#F4F6F8]'
                            }`}
                          >
                            <Upload
                              className="h-5 w-5 text-[#0088CC]"
                              aria-hidden="true"
                            />
                            <p className="mt-2 text-[14px] font-medium text-[#0F2C59]">
                              Kliknite da izaberete fotografiju ili prevucite
                              fajl ovde
                            </p>
                            <p className="mt-1 text-[12.5px] text-[#64748B]">
                              JPG, PNG, WEBP ili PDF · maksimalno 10 MB
                            </p>
                          </div>
                        ) : (
                          <div className="mt-2 flex items-center justify-between gap-3 rounded-md border border-[#CBD5E1] bg-[#F4F6F8] p-3">
                            <div className="flex items-center gap-3 min-w-0">
                              {previewUrl ? (
                                <img
                                  src={previewUrl}
                                  alt="Pregled priložene skice"
                                  className="h-12 w-12 rounded-sm object-cover border border-[#E2E8F0] shrink-0"
                                />
                              ) : (
                                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-white border border-[#E2E8F0] text-[#0088CC] shrink-0">
                                  <FileImage
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className="truncate text-[14px] font-semibold text-[#0F2C59]">
                                  {attachedFile.name}
                                </p>
                                <p className="text-[12px] text-[#64748B] font-mono tabular-nums">
                                  {formatFileSize(attachedFile.size)}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={handleRemoveFile}
                              aria-label="Ukloni priloženi fajl"
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-white hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}

                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={handleFileInputChange}
                          className="sr-only"
                        />

                        {errors.file && (
                          <p
                            role="alert"
                            className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                          >
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.file}</span>
                          </p>
                        )}
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#0088CC] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0072AC] active:scale-[0.99] transition-all duration-150 cursor-pointer"
                        >
                          <span>Nastavi na kontakt podatke</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Compact Step 1 Summary */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-[#F4F6F8] border border-[#E2E8F0] px-4 py-3 text-[13.5px]">
                        <div className="min-w-0">
                          <span className="text-[#64748B]">Izabrano: </span>
                          <span className="font-semibold text-[#0F2C59]">
                            {selectedCategories.join(', ')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-[13px] font-semibold text-[#0088CC] hover:text-[#0F2C59] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Izmeni
                        </button>
                      </div>

                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="quote-fullName"
                          className="block text-[14px] font-semibold text-[#0F2C59]"
                        >
                          Ime i prezime <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={values.fullName}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          placeholder="npr. Marko Petrović"
                          aria-invalid={Boolean(errors.fullName)}
                          className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#94A3B8] transition-colors ${
                            errors.fullName
                              ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                              : 'border-[#CBD5E1] bg-white focus:border-[#0088CC]'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                          >
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-[14px] font-semibold text-[#0F2C59]"
                        >
                          Broj telefona <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={values.phone}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          placeholder="npr. 065 212 0972"
                          aria-invalid={Boolean(errors.phone)}
                          className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#94A3B8] tabular-nums transition-colors ${
                            errors.phone
                              ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                              : 'border-[#CBD5E1] bg-white focus:border-[#0088CC]'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                          >
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* Location */}
                      <div>
                        <label
                          htmlFor="quote-location"
                          className="block text-[14px] font-semibold text-[#0F2C59]"
                        >
                          Lokacija <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-location"
                          name="location"
                          type="text"
                          autoComplete="address-level2"
                          required
                          value={values.location}
                          onChange={handleInputChange}
                          onBlur={handleInputBlur}
                          placeholder="npr. Niš – Medijana, Pantelej, okolina..."
                          aria-invalid={Boolean(errors.location)}
                          className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#94A3B8] transition-colors ${
                            errors.location
                              ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                              : 'border-[#CBD5E1] bg-white focus:border-[#0088CC]'
                          }`}
                        />
                        {errors.location && (
                          <p
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-700"
                          >
                            <AlertCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.location}</span>
                          </p>
                        )}
                      </div>

                      {submitError && (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-md border border-[#DC2626]/35 bg-[#FEF2F2] px-4 py-3.5"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#DC2626]"
                            aria-hidden="true"
                          />
                          <div className="text-[13.5px] leading-[1.6] text-[#991B1B]">
                            <p>{submitError}</p>
                            <p className="mt-1">
                              Vaši podaci su ostali upisani — možete samo ponovo pritisnuti dugme.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Step 2 Buttons */}
                      <div className="pt-2 flex flex-col-reverse sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-5 py-3.5 text-[14.5px] font-semibold text-[#0F2C59] hover:bg-[#F4F6F8] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Nazad</span>
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          aria-busy={isSubmitting}
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#0088CC] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0072AC] active:scale-[0.99] transition-all duration-150 cursor-pointer shadow-[0_6px_20px_-6px_rgba(0,136,204,0.45)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-[#0088CC] disabled:active:scale-100"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              <span>Šaljemo zahtev…</span>
                            </>
                          ) : (
                            <>
                              <span>Pošalji zahtev za besplatnu ponudu</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Reassuring Sub-note */}
                  <p className="mt-6 pt-5 border-t border-[#E2E8F0] text-[13.5px] leading-[1.6] text-[#4A4E54]">
                    Žurite? Pozovite nas direktno na{' '}
                    <a
                      href={CONTACT.phoneHref}
                      className="font-semibold text-[#0F2C59] underline decoration-[#0088CC]/50 underline-offset-2 hover:text-[#0088CC] tabular-nums"
                    >
                      {CONTACT.phoneDisplay}
                    </a>{' '}
                    ili pošaljite poruku na{' '}
                    <a
                      href={CONTACT.viberHref}
                      className="font-semibold text-[#0088CC] underline decoration-[#0088CC]/50 underline-offset-2 hover:text-[#0F2C59]"
                    >
                      Viber
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
