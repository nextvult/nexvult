import type { Lang } from './content';

export interface ContactCopy {
  kicker: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  telegram: { label: string; hint: string };
  email: { label: string; hint: string };
  phone: { label: string; hint: string };
  hoursLabel: string;
  hoursValue: string;
  locationLabel: string;
  locationValue: string;
  responseNote: string;
  formCta: string;
  copy: string;
  copied: string;
  emptyNote: string;
}

export const CONTACT_COPY: Record<Lang, ContactCopy> = {
  uz: {
    kicker: 'Aloqa',
    title: 'Loyihangizni',
    titleAccent: 'birga boshlaymiz',
    subtitle: 'Qulay kanalni tanlang yoki qisqa ariza qoldiring.',
    telegram: { label: 'Telegram', hint: 'Tez javob' },
    email: { label: 'Email', hint: 'Batafsil so‘rovlar uchun' },
    phone: { label: 'Telefon', hint: 'Ish vaqtida qo‘ng‘iroq qiling' },
    hoursLabel: 'Ish vaqti',
    hoursValue: 'Du–Sha, 9:00–19:00',
    locationLabel: 'Manzil',
    locationValue: 'Toshkent, O‘zbekiston',
    responseNote: 'Arizangizga tez orada javob beramiz',
    formCta: 'Ariza qoldirish',
    copy: 'Nusxalash',
    copied: 'Nusxalandi',
    emptyNote: 'Ariza qoldiring, biz sizga o‘zimiz javob beramiz.',
  },
  ru: {
    kicker: 'Контакты',
    title: 'Начнём ваш проект',
    titleAccent: 'вместе',
    subtitle: 'Выберите удобный канал или оставьте короткую заявку.',
    telegram: { label: 'Telegram', hint: 'Быстрый ответ' },
    email: { label: 'Email', hint: 'Для подробных запросов' },
    phone: { label: 'Телефон', hint: 'Звоните в рабочее время' },
    hoursLabel: 'Часы работы',
    hoursValue: 'Пн–Сб, 9:00–19:00',
    locationLabel: 'Адрес',
    locationValue: 'Ташкент, Узбекистан',
    responseNote: 'Мы ответим на вашу заявку',
    formCta: 'Оставить заявку',
    copy: 'Копировать',
    copied: 'Скопировано',
    emptyNote: 'Оставьте заявку, и мы сами с вами свяжемся.',
  },
  en: {
    kicker: 'Contact',
    title: 'Let’s start your',
    titleAccent: 'project together',
    subtitle: 'Pick a convenient channel or leave a short request.',
    telegram: { label: 'Telegram', hint: 'Fast reply' },
    email: { label: 'Email', hint: 'For detailed requests' },
    phone: { label: 'Phone', hint: 'Call during working hours' },
    hoursLabel: 'Working hours',
    hoursValue: 'Mon–Sat, 9:00–19:00',
    locationLabel: 'Location',
    locationValue: 'Tashkent, Uzbekistan',
    responseNote: 'We’ll get back to you soon',
    formCta: 'Leave a request',
    copy: 'Copy',
    copied: 'Copied',
    emptyNote: 'Leave a request and we’ll get back to you soon.',
  },
};

// Telefon va manzil SITE_CONTACT da yo‘q — shu yerga yozing.
// phone: masalan '+998901234567'; address: ixtiyoriy (bo‘sh bo‘lsa standart joylashuv ko‘rsatiladi)
export const CONTACT_EXTRA = { phone: '', address: '' };
