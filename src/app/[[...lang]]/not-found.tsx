import Link from 'next/link';

const T = {
  uz: { title: 'Sahifa topilmadi', body: 'Siz qidirgan sahifa mavjud emas yoki ko‘chirilgan.', home: 'Bosh sahifaga qaytish' },
  ru: { title: 'Страница не найдена', body: 'Страница, которую вы ищете, не существует или была перемещена.', home: 'Вернуться на главную' },
  en: { title: 'Page not found', body: 'The page you are looking for does not exist or has moved.', home: 'Back to home' },
};

export default function NotFound() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono-tabular text-sm text-[#3A7000] dark:text-[#B5FF1D]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">{T.uz.title} · {T.ru.title} · {T.en.title}</h1>
      <p className="max-w-md text-[#525850] dark:text-[#98A096]">
        {T.uz.body}
        <br />
        {T.ru.body}
        <br />
        {T.en.body}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B5FF1D] text-[#080A08] text-sm font-semibold hover:bg-[#c5ff4d] transition-colors"
      >
        {T.uz.home} · {T.ru.home} · {T.en.home}
      </Link>
    </main>
  );
}
