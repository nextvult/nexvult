'use client';

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Layers, Loader2, X } from 'lucide-react';
import { Lang, ProjectItem, ServiceItem, SiteCopy } from '../data/content';

const L = {
  required: { uz: 'majburiy maydon', ru: 'обязательное поле', en: 'required field' },
  requiredHint: { uz: '* — majburiy maydonlar', ru: '* — обязательные поля', en: '* — required fields' },
  closeDialog: { uz: 'Oynani yopish', ru: 'Закрыть окно', en: 'Close dialog' },
  closeCase: { uz: 'Loyiha tavsifini yopish', ru: 'Закрыть описание проекта', en: 'Close case study' },
  closeShowcase: { uz: 'Namunalarni yopish', ru: 'Закрыть примеры', en: 'Close showcase' },
  close: { uz: 'Yopish', ru: 'Закрыть', en: 'Close' },
  sendError: {
    uz: 'Arizani yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.',
    ru: 'Не удалось отправить заявку. Проверьте интернет-соединение и попробуйте ещё раз.',
    en: 'We could not send your request. Check your connection and try again.',
  },
  privacyTitle: { uz: 'Maxfiylik siyosati — NEXVULT', ru: 'Политика конфиденциальности — NEXVULT', en: 'Privacy Policy — NEXVULT' },
  termsTitle: { uz: 'Foydalanish shartlari — NEXVULT', ru: 'Условия использования — NEXVULT', en: 'Terms of Service — NEXVULT' },
  privacyBody: {
    uz: 'NEXVULT faqatgina loyiha bo‘yicha maslahat olish uchun o‘zingiz yuborgan aloqa ma’lumotlari va loyiha tavsifini qabul qiladi. Barcha ma’lumotlar qat’iy maxfiylik asosida saqlanadi va uchinchi shaxslarga berilmaydi.',
    ru: 'NEXVULT получает только те контактные данные и описание проекта, которые вы добровольно отправляете для консультации. Все данные хранятся на условиях строгой конфиденциальности и не передаются третьим лицам.',
    en: 'NEXVULT collects only the contact details and project brief you voluntarily submit when requesting an engineering consultation. Client briefs are handled under strict mutual confidentiality and are never shared with third parties.',
  },
  termsBody: {
    uz: 'NEXVULT tomonidan yaratilgan barcha dasturiy arxitektura, manba kodi va UI tizimlari bosqichma-bosqich shartnoma asosida topshiriladi. Yakuniy bosqich tugagach, barcha mualliflik huquqlari mijozga to‘liq o‘tkaziladi.',
    ru: 'Вся программная архитектура, исходный код и UI-системы, созданные NEXVULT, передаются по поэтапному договору. После завершения заключительного этапа все авторские права полностью переходят к заказчику.',
    en: 'All software architecture, source code, and UI systems built by NEXVULT are governed by milestone-based delivery agreements. Full intellectual property transfers to the client upon final milestone completion.',
  },
} satisfies Record<string, Record<Lang, string>>;

/** Moves focus into an open dialog, keeps Tab inside it, and restores focus on close. */
function useDialogFocus(active: boolean, ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement as HTMLElement | null;
    const selector =
      'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, select, [tabindex]:not([tabindex="-1"])';
    const t = window.setTimeout(() => {
      // Focus the dialog itself (tabIndex=-1): screen readers announce it, Tab goes to the first
      // control, and no focus ring flashes on the close button when opened by tap/click.
      ref.current?.focus({ preventScroll: true });
    }, 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !ref.current) return;
      const items = Array.from(ref.current.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (document.activeElement === ref.current) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [active, ref]);
}


interface InquiryModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  copy: SiteCopy['modal'];
  services: ServiceItem[];
  initialServiceId?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  lang,
  open,
  onClose,
  copy,
  services,
  initialServiceId,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogFocus(open, panelRef);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [serviceId, setServiceId] = useState(initialServiceId || services[0]?.id || 'web');
  const [budget, setBudget] = useState(copy.budgets[1] || copy.budgets[0]);
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string; brief?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const abortRef = useRef<AbortController | null>(null);
  const handleCloseRef = useRef<() => void>(() => {});
  const titleId = useId();
  const initialRef = useRef({ initialServiceId, services, budgets: copy.budgets });
  initialRef.current = { initialServiceId, services, budgets: copy.budgets };

  // Fresh form on every open; abort any in-flight request on close/unmount.
  useLayoutEffect(() => {
    if (!open) return;
    const { initialServiceId: id, services: svc, budgets } = initialRef.current;
    setName('');
    setContact('');
    setBrief('');
    setErrors({});
    setSubmitted(false);
    setSending(false);
    setSendError(false);
    setServiceId(id || svc[0]?.id || 'web');
    setBudget(budgets[1] || budgets[0]);
    return () => {
      abortRef.current?.abort();
      abortRef.current = null;
    };
  }, [open]);

  useEffect(() => {
    setBudget(copy.budgets[1] || copy.budgets[0]);
  }, [copy.budgets]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const validate = () => {
    const nextErrors: { name?: string; contact?: string; brief?: string } = {};
    if (name.trim().length < 2) nextErrors.name = copy.errors.name;
    const c = contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
    const isPhoneOrTg = c.startsWith('@') ? c.length >= 4 : c.replace(/\D/g, '').length >= 7;
    if (!isEmail && !isPhoneOrTg) nextErrors.contact = copy.errors.contact;
    if (brief.trim().length < 8) nextErrors.brief = copy.errors.brief;
    setErrors(nextErrors);
    const firstInvalid = nextErrors.name ? 'inq-name' : nextErrors.contact ? 'inq-contact' : nextErrors.brief ? 'inq-brief' : null;
    if (firstInvalid) requestAnimationFrame(() => document.getElementById(firstInvalid)?.focus());
    return !firstInvalid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || !validate()) return;
    setSending(true);
    setSendError(false);
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          name,
          contact,
          service: services.find((s) => s.id === serviceId)?.title ?? serviceId,
          budget,
          brief,
          lang,
          website: honeypotRef.current?.value ?? '',
        }),
      });
      if (ctrl.signal.aborted) return;
      const data = await res.json().catch(() => null);
      if (ctrl.signal.aborted) return;
      if (!res.ok || !data || data.ok !== true) throw new Error(String(res.status));
      setSubmitted(true);
    } catch {
      if (!ctrl.signal.aborted) setSendError(true);
    } finally {
      if (abortRef.current === ctrl) {
        abortRef.current = null;
        setSending(false);
      }
    }
  };

  const handleResetAndClose = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    onClose();
  };

  handleCloseRef.current = handleResetAndClose;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 sm:bg-black/70 sm:backdrop-blur-md"
          onClick={handleResetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            ref={panelRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent className="w-full max-w-xl rounded-t-3xl sm:rounded-3xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D100C] overscroll-contain px-5 pt-4 pb-5 sm:p-8 shadow-2xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto"
          >
            <div aria-hidden="true" className="sm:hidden mx-auto -mt-1 mb-3 h-1 w-10 rounded-full bg-black/15 dark:bg-white/20" />
            <div className="flex items-start justify-between gap-4 mb-4 sm:mb-6">
              <div>
                <h3
                  id={titleId}
                  className="font-display text-lg sm:text-2xl font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]"
                >
                  {submitted ? copy.successTitle : copy.projectTitle}
                </h3>
                {!submitted && (
                  <p className="text-[13px] sm:text-sm text-[#5A6058] dark:text-[#8E968C] mt-1">
                    {copy.projectSubtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label={L.closeDialog[lang]}
                className="icon-btn-glass w-9 h-9 rounded-full shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#B5FF1D]/20 flex items-center justify-center text-[#3A7000] dark:text-[#B5FF1D]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="text-base text-[#2C312B] dark:text-[#D5DBD3] max-w-md mx-auto mb-6">
                  {copy.successBody}
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="btn-primary px-6 py-3 text-sm"
                >
                  {copy.doneButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                {/* Honeypot (hidden from people, bots fill it) */}
                <input
                  ref={honeypotRef}
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] w-px h-px opacity-0"
                />
                <p className="text-xs text-[#525850] dark:text-[#98A096]">{L.requiredHint[lang]}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-medium text-[#4D534B] dark:text-[#A4ABA2] mb-1.5"
                    >
                      {copy.nameLabel}<span aria-hidden="true" className="text-[#3A7000] dark:text-[#B5FF1D]"> *</span>
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'inq-name-err' : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder={copy.namePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/12 dark:border-white/12 bg-[#F7F8F5] dark:bg-[#131712] text-base sm:text-sm text-[#0B0C0B] dark:text-[#F4F6F1] placeholder:text-[#666D63] dark:placeholder:text-[#8D958B] focus:outline-none focus:border-[#68B800] dark:focus:border-[#B5FF1D]"
                    />
                    {errors.name && (
                      <p id="inq-name-err" role="alert" className="text-xs text-red-500 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inq-contact"
                      className="block text-xs font-medium text-[#4D534B] dark:text-[#A4ABA2] mb-1.5"
                    >
                      {copy.contactLabel}<span aria-hidden="true" className="text-[#3A7000] dark:text-[#B5FF1D]"> *</span>
                    </label>
                    <input
                      id="inq-contact"
                      type="text"
                      autoComplete="email"
                      inputMode="email"
                      aria-required="true"
                      aria-invalid={!!errors.contact}
                      aria-describedby={errors.contact ? 'inq-contact-err' : undefined}
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder={copy.contactPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/12 dark:border-white/12 bg-[#F7F8F5] dark:bg-[#131712] text-base sm:text-sm text-[#0B0C0B] dark:text-[#F4F6F1] placeholder:text-[#666D63] dark:placeholder:text-[#8D958B] focus:outline-none focus:border-[#68B800] dark:focus:border-[#B5FF1D]"
                    />
                    {errors.contact && (
                      <p id="inq-contact-err" role="alert" className="text-xs text-red-500 mt-1">{errors.contact}</p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#4D534B] dark:text-[#A4ABA2] mb-1.5">
                    {copy.serviceLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                    {services.map((s) => {
                      const active = serviceId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setServiceId(s.id)}
                          className="chip-glass px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 !rounded-xl sm:!rounded-full text-xs text-left sm:text-center leading-tight"
                        >
                          {s.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#4D534B] dark:text-[#A4ABA2] mb-1.5">
                    {copy.budgetLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {copy.budgets.map((b) => {
                      const active = budget === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBudget(b)}
                          className="chip-glass px-3 py-2 sm:py-1.5 min-h-[40px] sm:min-h-0 rounded-full text-xs text-left leading-tight !rounded-xl"
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-brief"
                    className="block text-xs font-medium text-[#4D534B] dark:text-[#A4ABA2] mb-1.5"
                  >
                    {copy.briefLabel}<span aria-hidden="true" className="text-[#3A7000] dark:text-[#B5FF1D]"> *</span>
                  </label>
                  <textarea
                    id="inq-brief"
                    rows={4}
                    aria-required="true"
                      aria-invalid={!!errors.brief}
                    aria-describedby={errors.brief ? 'inq-brief-err' : undefined}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (errors.brief) setErrors((p) => ({ ...p, brief: undefined }));
                    }}
                    placeholder={copy.briefPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/12 dark:border-white/12 bg-[#F7F8F5] dark:bg-[#131712] text-base sm:text-sm text-[#0B0C0B] dark:text-[#F4F6F1] placeholder:text-[#666D63] dark:placeholder:text-[#8D958B] focus:outline-none focus:border-[#68B800] dark:focus:border-[#B5FF1D] resize-none"
                  />
                  {errors.brief && (
                    <p id="inq-brief-err" role="alert" className="text-xs text-red-500 mt-1">{errors.brief}</p>
                  )}
                </div>

                {sendError && (
                  <p role="alert" className="text-sm text-red-500">
                    {L.sendError[lang]}
                  </p>
                )}

                <div className="sticky bottom-0 z-10 -mx-5 -mb-5 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#0D100C] flex flex-row items-stretch gap-2.5 sm:static sm:mx-0 sm:mb-0 sm:px-0 sm:pb-0 sm:pt-2 sm:border-0 sm:bg-transparent sm:dark:bg-transparent sm:items-center sm:justify-end sm:gap-3">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="btn-glass shrink-0 px-3 min-[400px]:px-4 py-3 sm:py-2.5 text-[13px] sm:text-xs"
                  >
                    {copy.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={sending}
                    aria-busy={sending}
                    className="btn-primary flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 min-[400px]:px-5 py-3 sm:py-2.5 text-[13px] min-[400px]:text-sm sm:text-xs whitespace-nowrap disabled:cursor-wait"
                  >
                    <span>{copy.submit}</span>
                    {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowUpRight className="w-4 h-4" />}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ProjectModalProps {
  lang: Lang;
  project: ProjectItem | null;
  onClose: () => void;
  copy: SiteCopy['portfolioSection'];
  onBuildSimilar: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  lang,
  project,
  onClose,
  copy,
  onBuildSimilar,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogFocus(!!project, panelRef);
  const titleId = useId();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 sm:bg-black/75 sm:backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            ref={panelRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent className="w-full max-w-2xl rounded-t-3xl sm:rounded-3xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D100C] overscroll-contain overflow-hidden shadow-2xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto"
          >
            <div className="relative aspect-[16/9] w-full bg-[#0A0C0A]">
              {!imgError ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  onError={() => setImgError(true)}
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#B5FF1D]">
                  <Layers className="w-10 h-10" />
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={L.closeCase[lang]}
                className="icon-btn-glass absolute top-4 right-4 w-9 h-9 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 space-y-4 sm:space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#646B62] dark:text-[#8E968C] mb-1.5">
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center rounded-full border border-[#69B500]/40 dark:border-[#B5FF1D]/35 bg-[#B5FF1D]/15 px-2 py-0.5 text-xs font-medium text-[#3A7000] dark:text-[#B5FF1D]">
                    {copy.conceptBadge}
                  </span>
                </div>
                <h3 id={titleId} className="font-display text-xl sm:text-2xl font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]">
                  {project.title}
                </h3>
              </div>

              <div className="p-4 rounded-2xl border border-black/[0.07] dark:border-white/[0.08] bg-[#F6F7F4] dark:bg-[#121611]">
                <h4 className="text-xs font-semibold text-[#646B62] dark:text-[#8E968C] mb-2.5">
                  {copy.resultsLabel}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {project.results.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm text-[#2C312B] dark:text-[#D5DBD3]">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#5CA300] dark:bg-[#B5FF1D] shrink-0" aria-hidden="true" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <h4 className="text-xs font-semibold text-[#646B62] dark:text-[#8E968C] mb-1.5">
                    {copy.challengeLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#2C312B] dark:text-[#D5DBD3]">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#646B62] dark:text-[#8E968C] mb-1.5">
                    {copy.solutionLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#2C312B] dark:text-[#D5DBD3]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="text-xs text-[#5A6058] dark:text-[#8E968C]">
                  {project.stack.join(' · ')}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBuildSimilar();
                  }}
                  className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 text-sm sm:text-xs whitespace-nowrap shrink-0"
                >
                  <span>{copy.startSimilarCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ShowcaseModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  title: string;
  subtitle: string;
  ctaLabel: string;
  conceptBadge: string;
  onStartProject: () => void;
}

export const ShowcaseModal: React.FC<ShowcaseModalProps> = ({
  lang,
  open,
  onClose,
  projects,
  title,
  subtitle,
  ctaLabel,
  conceptBadge,
  onStartProject,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogFocus(open, panelRef);
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 sm:bg-black/75 sm:backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            ref={panelRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent className="w-full max-w-3xl rounded-t-3xl sm:rounded-3xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D100C] overscroll-contain px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 shadow-2xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto"
          >
            <div aria-hidden="true" className="sm:hidden mx-auto -mt-1 mb-3 h-1 w-10 rounded-full bg-black/15 dark:bg-white/20" />
            <div className="flex items-start justify-between gap-4 mb-4 sm:mb-5">
              <div>
                <h3 id={titleId} className="font-display text-lg sm:text-2xl font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A6058] dark:text-[#8E968C] mt-1">
                  {subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={L.closeShowcase[lang]}
                className="icon-btn-glass w-9 h-9 rounded-full shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative mb-4 sm:mb-5">
            <div className="swipe-row -mx-5 px-5 pr-10 flex gap-2 overflow-x-auto sm:mx-0 sm:px-0 sm:pr-0 sm:flex-wrap sm:overflow-visible">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={activeIndex === idx}
                  className="chip-glass shrink-0 whitespace-nowrap px-3 py-2 min-h-[44px] sm:min-h-0 sm:py-1.5 rounded-full text-xs"
                >
                  {p.categoryLabel}
                </button>
              ))}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -right-5 w-10 bg-gradient-to-l from-white dark:from-[#0D100C] to-transparent sm:hidden" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-[#0A0C0A] mb-4 sm:mb-5">
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="inline-flex items-center rounded-full border border-[#69B500]/40 dark:border-[#B5FF1D]/35 bg-[#B5FF1D]/15 px-2 py-0.5 text-xs font-medium text-[#3A7000] dark:text-[#B5FF1D]">
                        {conceptBadge}
                      </span>
                      <span className="text-xs text-[#3A7000] dark:text-[#B5FF1D] font-mono-tabular">
                        {current.impactMetric}
                      </span>
                    </div>
                    <div className="font-display text-lg font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]">
                      {current.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartProject();
                    }}
                    className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 text-sm sm:text-xs whitespace-nowrap shrink-0"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  lang: Lang;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, lang, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogFocus(!!type, panelRef);
  const titleId = useId();

  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);
  return (
    <AnimatePresence>
      {type && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 sm:bg-black/70 sm:backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            ref={panelRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#0D100C] overscroll-contain px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 shadow-2xl max-h-[92dvh] sm:max-h-[90dvh] overflow-y-auto"
          >
            <div aria-hidden="true" className="sm:hidden mx-auto -mt-1 mb-3 h-1 w-10 rounded-full bg-black/15 dark:bg-white/20" />
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 id={titleId} className="font-display text-base sm:text-lg font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]">
                {type === 'privacy' ? L.privacyTitle[lang] : L.termsTitle[lang]}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label={L.close[lang]}
                className="icon-btn-glass w-9 h-9 rounded-full shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#4D534B] dark:text-[#A4ABA2]">
              {type === 'privacy' ? L.privacyBody[lang] : L.termsBody[lang]}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
