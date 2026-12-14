import type { Lang } from './content';

export type FaqCopy = {
  kicker: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  ctaText: string;
  ctaButton: string;
  items: { q: string; a: string }[];
};

export const FAQ_COPY: Record<Lang, FaqCopy> = {
  uz: {
    kicker: 'Savollar',
    title: 'Ko‘p so‘raladigan',
    titleAccent: 'savollar',
    subtitle: 'Loyihani boshlashdan oldin odatda so‘raladigan savollarga qisqa va ochiq javoblar.',
    ctaText: 'Yana savolingiz bormi? Qisqa qo‘ng‘iroqda hammasini tushuntirib beramiz.',
    ctaButton: 'Loyihani boshlash',
    items: [
      {
        q: 'Loyiha qancha turadi?',
        a: 'Narx loyiha hajmiga va funksiyalarga bog‘liq. Qisqa suhbatdan so‘ng bepul baho beramiz.',
      },
      {
        q: 'Loyiha qancha vaqtda tayyor bo‘ladi?',
        a: 'Muddat loyiha hajmi va murakkabligiga bog‘liq. Talablarni birgalikda muhokama qilgach, aniq muddatni birga kelishib olamiz.',
      },
      {
        q: 'Kod va huquqlar kimda qoladi?',
        a: 'Sizda. Loyiha tugagach to‘liq manba kodi va barcha huquqlarni topshiramiz.',
      },
      {
        q: 'Ishga tushgandan keyin qo‘llab-quvvatlaysizmi?',
        a: 'Ha, xatolarni tuzatish, yangilash va yangi imkoniyatlar qo‘shishda yordam beramiz. Shartlarni shartnomada oldindan kelishamiz.',
      },
      {
        q: 'Shartnoma tuzasizmi, to‘lov qanday?',
        a: 'Ha, ish rasmiy shartnoma asosida olib boriladi. To‘lov bosqichma-bosqich: har bir tayyor bosqichdan keyin.',
      },
      {
        q: 'Mavjud sayt yoki ilovani yaxshilay olasizmi?',
        a: 'Ha, avval mavjud holatni ko‘rib chiqamiz. Keyin yangilash, tezlashtirish yoki qayta ishlashni taklif qilamiz.',
      },
      {
        q: 'Qanday boshlaymiz?',
        a: 'So‘rov qoldiring — tez orada bog‘lanib, qisqa qo‘ng‘iroq qilamiz. So‘ng muddat va narx bilan taklif yuboramiz.',
      },
    ],
  },
  ru: {
    kicker: 'Вопросы',
    title: 'Часто задаваемые',
    titleAccent: 'вопросы',
    subtitle: 'Короткие и честные ответы на вопросы, которые обычно задают перед началом проекта.',
    ctaText: 'Остались вопросы? Всё объясним на коротком звонке.',
    ctaButton: 'Начать проект',
    items: [
      {
        q: 'Сколько стоит проект?',
        a: 'Стоимость зависит от объёма проекта и функций. После короткого разговора мы бесплатно оценим работу.',
      },
      {
        q: 'За какое время будет готов проект?',
        a: 'Срок зависит от объёма и сложности проекта. После обсуждения требований мы вместе согласуем точные сроки.',
      },
      {
        q: 'Кому принадлежат код и права?',
        a: 'Вам. По завершении проекта мы передаём полный исходный код и все права.',
      },
      {
        q: 'Поддерживаете ли вы проект после запуска?',
        a: 'Да, поможем с исправлением ошибок, обновлениями и добавлением новых возможностей. Условия заранее фиксируются в договоре.',
      },
      {
        q: 'Заключаете ли вы договор? Как проходит оплата?',
        a: 'Да, мы работаем по официальному договору. Оплата поэтапная: после каждого завершённого этапа.',
      },
      {
        q: 'Можете ли вы улучшить существующий сайт или приложение?',
        a: 'Да. Сначала изучим текущее состояние, затем предложим обновление, ускорение или переработку.',
      },
      {
        q: 'Как начать работу?',
        a: 'Оставьте заявку — мы свяжемся с вами для короткого звонка. Затем отправим предложение со сроками и стоимостью.',
      },
    ],
  },
  en: {
    kicker: 'FAQ',
    title: 'Frequently asked',
    titleAccent: 'questions',
    subtitle: 'Short, honest answers to what people usually ask before starting a project.',
    ctaText: 'Still have a question? We’ll walk you through it on a short call.',
    ctaButton: 'Start a project',
    items: [
      {
        q: 'How much does a project cost?',
        a: 'It depends on scope and features. After a short call, we give you a free estimate.',
      },
      {
        q: 'How long does it take?',
        a: 'Timing depends on the scope and complexity of the project. After we discuss your requirements, we agree on the timeline together.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. At the end of the project you receive the full source code and all rights.',
      },
      {
        q: 'Do you offer support after launch?',
        a: 'Yes, we help with fixes, updates and new features. Terms are agreed in the contract up front.',
      },
      {
        q: 'Do you sign a contract? How does payment work?',
        a: 'Yes, we work under a formal contract. Payment is staged, after each completed milestone.',
      },
      {
        q: 'Can you improve an existing site or app?',
        a: 'Yes. We first review what you have, then propose an update, speed-up or rework.',
      },
      {
        q: 'How do we get started?',
        a: 'Leave a request and we’ll get back to you soon for a short call. Then we’ll send a proposal with timeline and price.',
      },
    ],
  },
};
