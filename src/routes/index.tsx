import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Dumbbell,
  Users,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Star,
  Zap,
  Flame,
  Heart,
  Waves,
  Car,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Instagram,
  Youtube,
  Send,
  Smartphone,
  Calendar,
  LineChart,
  User,
  Apple,
  Check,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import gymMachines from "@/assets/gym-machines.jpg";
import cardio from "@/assets/cardio.jpg";
import weights from "@/assets/weights.jpg";
import studio from "@/assets/studio.jpg";
import sauna from "@/assets/sauna.jpg";
import lounge from "@/assets/lounge.jpg";
import trainer1 from "@/assets/trainer1.jpg";
import trainer2 from "@/assets/trainer2.jpg";
import trainer3 from "@/assets/trainer3.jpg";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "PULSE — Премиальный фитнес-клуб в центре города" },
      {
        name: "description",
        content:
          "Тренируйся в PULSE: тренажёры Technogym, 40 тренеров, круглосуточный доступ, финская сауна и авторские программы.",
      },
    ],
  }),
});

/* ---------- helpers ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- data ---------- */

const nav = [
  { href: "#about", label: "О клубе" },
  { href: "#advantages", label: "Преимущества" },
  { href: "#pricing", label: "Абонементы" },
  { href: "#training", label: "Тренировки" },
  { href: "#trainers", label: "Тренеры" },
  { href: "#gallery", label: "Галерея" },
  { href: "#contacts", label: "Контакты" },
];

const advantages = [
  {
    icon: Dumbbell,
    title: "Современные тренажёры",
    text: "Более 180 единиц оборудования Technogym и Hammer Strength — обновляем парк каждый год.",
  },
  {
    icon: User,
    title: "Персональные тренировки",
    text: "Индивидуальная программа под ваши цели: сила, рельеф, выносливость или восстановление после травм.",
  },
  {
    icon: Users,
    title: "Групповые занятия",
    text: "Более 60 занятий в неделю: от йоги и стретчинга до бокса и HIIT в двух просторных залах.",
  },
  {
    icon: Car,
    title: "Бесплатная парковка",
    text: "Крытый паркинг на 120 мест прямо под клубом — оставляйте машину без ограничений по времени.",
  },
  {
    icon: Waves,
    title: "Финская сауна",
    text: "Настоящая финская сауна с эвкалиптом, зона релакса и душевые премиум-класса Hansgrohe.",
  },
  {
    icon: Sparkles,
    title: "Просторные раздевалки",
    text: "Индивидуальные шкафы с электронным замком, фен, косметика Rituals и полотенца включены.",
  },
];

const pricing = [
  {
    name: "Базовый",
    price: "14 900",
    period: "₸ / месяц",
    features: [
      "Доступ в зал с 07:00 до 23:00",
      "Тренажёрный и кардио-зал",
      "2 групповых занятия в неделю",
      "Раздевалка и душ",
    ],
    cta: "Оформить",
    highlight: false,
  },
  {
    name: "Премиум",
    price: "24 900",
    period: "₸ / месяц",
    features: [
      "Круглосуточный доступ 24/7",
      "Все групповые занятия без ограничений",
      "Финская сауна и зона релакса",
      "2 персональные тренировки в подарок",
      "Гостевой визит каждый месяц",
    ],
    cta: "Оформить",
    highlight: true,
    badge: "Хит продаж",
  },
  {
    name: "VIP",
    price: "49 900",
    period: "₸ / месяц",
    features: [
      "Персональный тренер и нутрициолог",
      "Индивидуальная программа питания",
      "Массаж 2 раза в месяц",
      "Приоритетная запись на всё",
      "Заморозка без ограничений",
    ],
    cta: "Оформить",
    highlight: false,
  },
];

const training = [
  {
    icon: Dumbbell,
    title: "Силовые тренировки",
    text: "Работа со свободными весами и на тренажёрах для роста силы и мышечной массы.",
  },
  {
    icon: Flame,
    title: "CrossFit",
    text: "Функциональные комплексы высокой интенсивности в отдельном зале с профессиональным инвентарём.",
  },
  {
    icon: Zap,
    title: "HIIT",
    text: "Короткие взрывные интервалы — сжигают жир и повышают выносливость всего за 30 минут.",
  },
  {
    icon: Heart,
    title: "Йога",
    text: "Хатха, виньяса и восстановительная практика в тёплом зале с натуральным освещением.",
  },
  {
    icon: Flame,
    title: "Бокс",
    text: "Постановка ударов, работа с мешком и лапами под руководством действующих спортсменов.",
  },
  {
    icon: Sparkles,
    title: "Функциональный тренинг",
    text: "Комплексная работа с телом: баланс, координация, мобильность и взрывная сила.",
  },
];

const trainers = [
  {
    photo: trainer1,
    name: "Артём Соколов",
    role: "Силовой тренинг · Пауэрлифтинг",
    exp: "12 лет опыта · КМС",
  },
  {
    photo: trainer2,
    name: "Елена Морозова",
    role: "Йога · Стретчинг · Пилатес",
    exp: "9 лет опыта · сертификат RYT-500",
  },
  {
    photo: trainer3,
    name: "Дмитрий Волков",
    role: "Бокс · Функциональный тренинг",
    exp: "15 лет опыта · МС по боксу",
  },
];

const gallery = [
  { src: gymMachines, alt: "Тренажёрный зал" },
  { src: cardio, alt: "Кардиозона" },
  { src: weights, alt: "Зона свободных весов" },
  { src: studio, alt: "Зал групповых занятий" },
  { src: sauna, alt: "Финская сауна" },
  { src: lounge, alt: "Зона отдыха" },
];

const reviews = [
  {
    name: "Анна К.",
    role: "Клиент 2 года",
    text: "Хожу в PULSE уже второй год. За это время удалось скинуть 14 килограммов и полюбить силовые. Персональные тренировки с Артёмом — лучшее вложение в себя.",
  },
  {
    name: "Максим Р.",
    role: "Клиент 1 год",
    text: "Приятно, что клуб работает круглосуточно — тренируюсь в 6 утра до работы. Оборудование идеальное, всегда чисто, персонал вежливый. Рекомендую всем.",
  },
  {
    name: "Ирина Л.",
    role: "Клиент 3 года",
    text: "Йога у Елены — это отдельная любовь. После работы прихожу как выжатый лимон, а ухожу с ясной головой. Сауна и лаунж после занятий — просто мечта.",
  },
  {
    name: "Сергей В.",
    role: "Клиент 6 месяцев",
    text: "Пробовал много клубов в городе — PULSE лучший по соотношению атмосферы и цены. Спарринги по боксу с Дмитрием прокачали не только тело, но и характер.",
  },
];

const faq = [
  {
    q: "Есть ли пробное занятие?",
    a: "Да, первое посещение бесплатно. Приходите с документом, наш администратор проведёт экскурсию и подберёт удобное время для знакомства с тренером.",
  },
  {
    q: "Нужна ли справка от врача?",
    a: "Медицинская справка не обязательна, но мы рекомендуем пройти консультацию у нашего спортивного врача — она входит в стоимость абонементов Премиум и VIP.",
  },
  {
    q: "Можно ли заморозить абонемент?",
    a: "Да. По базовому абонементу доступна заморозка до 14 дней в год, по Премиум — до 30 дней, по VIP — без ограничений по количеству дней.",
  },
  {
    q: "Есть ли детская комната?",
    a: "К сожалению, детской комнаты в клубе нет, но мы предлагаем гибкое расписание, чтобы вы могли тренироваться в удобное время.",
  },
  {
    q: "Как оплатить абонемент?",
    a: "Оплата принимается наличными, банковской картой и переводом. Действует рассрочка на 3 и 6 месяцев без переплат от банков-партнёров.",
  },
  {
    q: "Работаете ли вы в праздники?",
    a: "Да, клуб открыт 365 дней в году. В государственные праздники расписание групповых занятий может меняться — актуальную сетку смотрите в приложении.",
  },
];

/* ---------- components ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-2xl bg-black/60 border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2 font-display font-black text-xl tracking-tight"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-lime glow-lime" />
          PULSE
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacts"
          className="hidden lg:inline-flex items-center gap-2 bg-lime text-black font-semibold px-5 py-2.5 rounded-[20px] hover:scale-105 transition-transform"
        >
          Записаться <ArrowRight className="w-4 h-4" />
        </a>
        <button
          className="lg:hidden text-white p-2"
          aria-label="Открыть меню"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-white/10 backdrop-blur-2xl bg-black/80">
          <div className="px-6 py-6 flex flex-col gap-4">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-white/80 py-2"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="bg-lime text-black font-semibold px-5 py-3 rounded-[20px] text-center"
            >
              Записаться
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt=""
          width={1600}
          height={1200}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-12 gap-12 items-center w-full">
        <div className="lg:col-span-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 mb-8 text-sm text-white/80">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
            Открыт круглосуточно · Центр города
          </div>
          <h1 className="font-display font-black text-[13vw] leading-[0.9] md:text-[9rem] lg:text-[10rem]">
            Стань сильнее
            <br />
            <span className="text-lime">уже сегодня</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-white/70 leading-relaxed">
            PULSE — это премиальный фитнес-клуб для тех, кто ценит результат и атмосферу.
            Профессиональное оборудование, команда из 40 тренеров и продуманное пространство, где
            хочется возвращаться каждый день.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contacts"
              className="inline-flex items-center justify-center gap-2 bg-lime text-black font-semibold px-8 py-4 rounded-[20px] hover:scale-[1.03] transition-transform glow-lime"
            >
              Записаться <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 glass-strong text-white font-semibold px-8 py-4 rounded-[20px] hover:bg-white/10 transition-colors"
            >
              Выбрать абонемент
            </a>
          </div>
        </div>
      </div>
      {/* stats */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 backdrop-blur-xl bg-black/40">
        <div className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-3 gap-6">
          {[
            { v: "5000+", l: "довольных клиентов" },
            { v: "40", l: "профессиональных тренеров" },
            { v: "24/7", l: "круглосуточный доступ" },
          ].map((s) => (
            <div key={s.l} className="text-center md:text-left">
              <div className="font-display font-black text-3xl md:text-5xl text-lime">{s.v}</div>
              <div className="text-xs md:text-sm text-white/60 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div className="reveal">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            О клубе
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Пространство, <br /> которое <span className="text-lime">вдохновляет</span>
          </h2>
          <p className="mt-8 text-lg text-white/70 leading-relaxed">
            Мы построили PULSE для людей, которые не готовы идти на компромиссы. За семь лет работы
            клуб стал точкой притяжения для тех, кто ценит качество оборудования, чистоту
            пространства и внимание к деталям.
          </p>
          <p className="mt-4 text-lg text-white/70 leading-relaxed">
            Полторы тысячи квадратных метров, три специализированных зала, финская сауна и
            лаунж-зона — всё продумано так, чтобы тренировка становилась главным ритуалом дня.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { v: "1 500", l: "м² площади" },
              { v: "180+", l: "тренажёров" },
              { v: "60+", l: "занятий в неделю" },
            ].map((s) => (
              <div key={s.l} className="glass p-5">
                <div className="font-display font-black text-2xl text-lime">{s.v}</div>
                <div className="text-xs text-white/60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal relative">
          <div className="relative rounded-[20px] overflow-hidden aspect-[4/5]">
            <img
              src={gymMachines}
              alt="Интерьер клуба PULSE"
              width={1200}
              height={900}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="absolute -bottom-8 -left-8 glass-strong p-6 max-w-xs hidden md:block animate-float">
            <div className="text-lime font-display font-black text-4xl">7</div>
            <div className="text-white/70 text-sm mt-2">
              лет создаём премиальный фитнес в вашем городе
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Advantages() {
  return (
    <section id="advantages" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Преимущества
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Всё для вашего <span className="text-lime">результата</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((a, i) => (
            <div
              key={a.title}
              className="reveal glass p-8 hover:-translate-y-2 transition-transform duration-500"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="w-14 h-14 rounded-[20px] bg-lime/15 flex items-center justify-center mb-6">
                <a.icon className="w-7 h-7 text-lime" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3">{a.title}</h3>
              <p className="text-white/60 leading-relaxed">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Абонементы
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Выберите <span className="text-lime">свой</span> формат
          </h2>
          <p className="mt-6 text-lg text-white/60">
            Три тарифа с прозрачными условиями. Без скрытых платежей и обязательств на год.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`reveal relative p-8 rounded-[20px] flex flex-col ${
                p.highlight
                  ? "bg-lime text-black glow-lime lg:scale-105"
                  : "glass hover:bg-white/[0.04] transition-colors"
              }`}
            >
              {p.badge && (
                <div className="absolute -top-3 left-8 bg-black text-lime text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                  {p.badge}
                </div>
              )}
              <div className="font-display font-bold text-2xl">{p.name}</div>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display font-black text-6xl">{p.price}</span>
                <span className={p.highlight ? "text-black/70" : "text-white/50"}>{p.period}</span>
              </div>
              <ul className="mt-8 space-y-4 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${p.highlight ? "text-black" : "text-lime"}`}
                    />
                    <span className={p.highlight ? "text-black/80" : "text-white/70"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contacts"
                className={`mt-8 inline-flex items-center justify-center gap-2 font-semibold px-6 py-4 rounded-[20px] transition-all ${
                  p.highlight
                    ? "bg-black text-lime hover:scale-[1.02]"
                    : "bg-lime text-black hover:scale-[1.02]"
                }`}
              >
                {p.cta} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Training() {
  return (
    <section id="training" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Направления
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Тренировки на <span className="text-lime">любой</span> вкус
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {training.map((t) => (
            <div
              key={t.title}
              className="reveal group glass p-8 hover:bg-lime hover:text-black transition-all duration-500"
            >
              <t.icon className="w-10 h-10 text-lime group-hover:text-black mb-6 transition-colors" />
              <h3 className="font-display font-bold text-2xl mb-3">{t.title}</h3>
              <p className="text-white/60 group-hover:text-black/70 transition-colors leading-relaxed">
                {t.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trainers() {
  return (
    <section id="trainers" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Тренеры
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Команда, которая <span className="text-lime">знает</span> ваше тело
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {trainers.map((t) => (
            <div key={t.name} className="reveal group relative overflow-hidden rounded-[20px]">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={t.photo}
                  alt={t.name}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="font-display font-black text-2xl">{t.name}</div>
                <div className="text-lime text-sm mt-1 font-medium">{t.role}</div>
                <div className="text-white/60 text-sm mt-2">{t.exp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Галерея
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Загляните <span className="text-lime">внутрь</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {gallery.map((g, i) => (
            <div
              key={g.alt}
              className={`reveal relative rounded-[20px] overflow-hidden group ${
                i === 0 ? "col-span-2 row-span-2 aspect-square lg:aspect-auto" : "aspect-square"
              }`}
            >
              <img
                src={g.src}
                alt={g.alt}
                width={1200}
                height={900}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                {g.alt}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Отзывы
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            О нас говорят <span className="text-lime">лучше</span> нас
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="reveal glass p-8">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-lime fill-current" />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed text-lg">«{r.text}»</p>
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-lime/20 flex items-center justify-center text-lime font-bold">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-white/50 text-sm">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppSection() {
  const feats = [
    {
      icon: Calendar,
      title: "Запись на тренировки",
      text: "Бронируйте персональные и групповые занятия в один клик.",
    },
    {
      icon: Clock,
      title: "Расписание занятий",
      text: "Актуальная сетка групповых тренировок и напоминания за час.",
    },
    {
      icon: LineChart,
      title: "Отслеживание прогресса",
      text: "История тренировок, замеры и графики роста показателей.",
    },
    {
      icon: User,
      title: "Личный кабинет",
      text: "Абонемент, история посещений и оплаты в одном месте.",
    },
    {
      icon: Apple,
      title: "Программа питания",
      text: "Персональные планы от нутрициолога с расчётом БЖУ.",
    },
  ];
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="glass-strong p-8 md:p-16 grid lg:grid-cols-2 gap-12 items-center reveal">
          <div>
            <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
              Мобильное приложение
            </div>
            <h2 className="font-display font-black text-4xl md:text-6xl leading-[0.95]">
              Клуб <span className="text-lime">в кармане</span>
            </h2>
            <p className="mt-6 text-white/70 text-lg">
              Приложение PULSE — ваш персональный помощник в тренировках и питании. Всё, что нужно,
              всегда под рукой.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {feats.map((f) => (
                <div key={f.title} className="flex gap-3">
                  <f.icon className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold">{f.title}</div>
                    <div className="text-sm text-white/60">{f.text}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 rounded-[20px] font-semibold hover:scale-105 transition-transform"
              >
                <Apple className="w-5 h-5" /> App Store
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 rounded-[20px] font-semibold hover:scale-105 transition-transform"
              >
                <Smartphone className="w-5 h-5" /> Google Play
              </a>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="relative w-64 h-[520px] rounded-[40px] bg-gradient-to-br from-white/15 to-white/5 border border-white/20 p-3 animate-float">
              <div className="w-full h-full rounded-[32px] bg-black overflow-hidden p-6 flex flex-col">
                <div className="text-xs text-white/50">Сегодня, среда</div>
                <div className="font-display font-black text-2xl mt-1">Привет, Артём</div>
                <div className="mt-6 p-4 rounded-[20px] bg-lime text-black">
                  <div className="text-xs font-bold uppercase">Ближайшая тренировка</div>
                  <div className="font-display font-bold text-lg mt-2">CrossFit</div>
                  <div className="text-sm mt-1">Сегодня, 19:00 · Зал 2</div>
                </div>
                <div className="mt-4 p-4 rounded-[20px] bg-white/5 border border-white/10">
                  <div className="text-xs text-white/50">Прогресс за неделю</div>
                  <div className="mt-2 font-display font-black text-3xl text-lime">+4</div>
                  <div className="text-xs text-white/60">тренировки</div>
                </div>
                <div className="mt-auto grid grid-cols-4 gap-2 pt-4">
                  {[Calendar, LineChart, Apple, User].map((I, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-[14px] bg-white/5 flex items-center justify-center"
                    >
                      <I className="w-4 h-4 text-white/70" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="reveal glass overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-6 p-6 md:p-8 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-display font-bold text-lg md:text-xl">{q}</span>
        <ChevronDown
          className={`w-6 h-6 text-lime flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 pb-8 text-white/70 leading-relaxed">{a}</div>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="reveal mb-16 text-center">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Вопросы
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Частые <span className="text-lime">вопросы</span>
          </h2>
        </div>
        <div className="space-y-4">
          {faq.map((f) => (
            <FAQItem key={f.q} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    formRef.current?.reset();
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section id="contacts" className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="reveal max-w-3xl mb-16">
          <div className="text-lime text-sm font-semibold uppercase tracking-widest mb-6">
            Контакты
          </div>
          <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.95]">
            Приходите <span className="text-lime">знакомиться</span>
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="reveal glass p-8 md:p-10">
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white/50 text-sm">Адрес</div>
                  <div className="font-semibold text-lg">г. Алматы, ул. Достык, 91</div>
                  <div className="text-white/60 text-sm mt-1">Рядом с ТРЦ «Достык Плаза»</div>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white/50 text-sm">Телефон</div>
                  <a
                    href="tel:+77271234567"
                    className="font-semibold text-lg hover:text-lime transition-colors"
                  >
                    +7 (727) 123-45-67
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white/50 text-sm">Электронная почта</div>
                  <a
                    href="mailto:hello@pulse-club.kz"
                    className="font-semibold text-lg hover:text-lime transition-colors"
                  >
                    hello@pulse-club.kz
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-lime flex-shrink-0 mt-1" />
                <div>
                  <div className="text-white/50 text-sm">Режим работы</div>
                  <div className="font-semibold text-lg">Круглосуточно, 7 дней в неделю</div>
                  <div className="text-white/60 text-sm mt-1">Ресепшн: с 08:00 до 23:00</div>
                </div>
              </div>
            </div>
            <div className="mt-8 rounded-[20px] overflow-hidden border border-white/10 aspect-video">
              <iframe
                title="Карта клуба PULSE"
                src="https://yandex.ru/map-widget/v1/?ll=76.9500%2C43.2280&z=15&pt=76.9500,43.2280,pm2rdl"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
                loading="lazy"
              />
            </div>
          </div>
          <form ref={formRef} onSubmit={submit} className="reveal glass p-8 md:p-10 flex flex-col">
            <h3 className="font-display font-black text-3xl mb-2">Оставьте заявку</h3>
            <p className="text-white/60 mb-8">
              Перезвоним в течение 15 минут и подберём удобное время визита.
            </p>
            <div className="space-y-4 flex-1">
              <div>
                <label htmlFor="name" className="text-sm text-white/60">
                  Имя
                </label>
                <input
                  id="name"
                  required
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-[20px] px-5 py-4 focus:outline-none focus:border-lime placeholder:text-white/30"
                  placeholder="Как к вам обращаться"
                />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm text-white/60">
                  Телефон
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-[20px] px-5 py-4 focus:outline-none focus:border-lime placeholder:text-white/30"
                  placeholder="+7 (___) ___-__-__"
                />
              </div>
              <div>
                <label htmlFor="msg" className="text-sm text-white/60">
                  Комментарий
                </label>
                <textarea
                  id="msg"
                  rows={3}
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-[20px] px-5 py-4 focus:outline-none focus:border-lime placeholder:text-white/30 resize-none"
                  placeholder="Расскажите о ваших целях"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-lime text-black font-semibold px-6 py-4 rounded-[20px] hover:scale-[1.02] transition-transform"
            >
              {sent ? "Заявка отправлена" : "Отправить заявку"} <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-white/40 mt-4">
              Нажимая на кнопку, вы соглашаетесь с политикой обработки персональных данных.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-display font-black text-2xl">
            <span className="inline-block w-3 h-3 rounded-full bg-lime glow-lime" />
            PULSE
          </div>
          <p className="mt-4 text-white/50 text-sm leading-relaxed">
            Премиальный фитнес-клуб, где технологии и забота соединяются в одну идеальную
            тренировку.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-4">Разделы</div>
          <ul className="space-y-2 text-white/60 text-sm">
            {nav.slice(0, 5).map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-lime">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4">Контакты</div>
          <ul className="space-y-2 text-white/60 text-sm">
            <li>г. Алматы, ул. Достык, 91</li>
            <li>+7 (727) 123-45-67</li>
            <li>hello@pulse-club.kz</li>
            <li>Круглосуточно</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4">Мы в соцсетях</div>
          <div className="flex gap-3">
            {[Instagram, Youtube, Send].map((I, i) => (
              <a
                key={i}
                href="#"
                aria-label="Социальная сеть"
                className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-lime hover:text-black transition-colors"
              >
                <I className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-white/40">
          <div>© {new Date().getFullYear()} Фитнес-клуб PULSE. Все права защищены.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-lime">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-lime">
              Публичная оферта
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-4 text-center text-xs text-white/30">
          Сайт — работа для портфолио Максим-Жана
        </div>
      </div>
    </footer>
  );
}

function Home() {
  useReveal();
  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white overflow-x-hidden">
      <Nav />
      <Hero />
      <About />
      <Advantages />
      <Pricing />
      <Training />
      <Trainers />
      <Gallery />
      <Reviews />
      <AppSection />
      <FAQ />
      <Contacts />
      <Footer />
    </main>
  );
}
