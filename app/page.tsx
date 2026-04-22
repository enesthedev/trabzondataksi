import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Script from "next/script";
import { ArrowUpRight, Check, Phone, Star } from "lucide-react";
import { SiteNav } from "./nav";
import { FaqSection, type FaqItem } from "./faq";
import sumelaManastiri from "./images/sumela-manastiri.jpg";
import trabzonMeydan from "./images/trabzon-meydan.jpg";
import ayasofyaManastiri from "./images/ayasofya-manastiri.jpg";
import uzungolManzara from "./images/uzungol-manzara.jpg";
import logoCream from "./images/trabzondataksi-cream.svg";

const SITE_URL = "https://trabzondataksi.com";
const PHONE_DISPLAY = "+90 539 313 29 93";
const PHONE_TEL = "+905393132993";
const PHONE_SCHEMA = "+90-539-313-29-93";
const WHATSAPP_URL = "https://wa.me/905393132993";

// TODO: Replace placeholder address/geo with the real business location before launch.
const taxiServiceSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: "Trabzon Taksi",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  description:
    "Trabzon'da 7/24 havalimanı transferi, şehir içi ulaşım ve özel turlar — tek bir taksiyle, Trabzon'u bilen bir şoförle.",
  serviceType: ["Havalimanı transferi", "Şehir içi ulaşım", "Özel tur"],
  areaServed: [
    { "@type": "City", name: "Trabzon" },
    { "@type": "AdministrativeArea", name: "Ortahisar" },
    { "@type": "AdministrativeArea", name: "Akçaabat" },
    { "@type": "AdministrativeArea", name: "Yomra" },
    { "@type": "AdministrativeArea", name: "Araklı" },
    { "@type": "AdministrativeArea", name: "Of" },
    { "@type": "AdministrativeArea", name: "Sürmene" },
    { "@type": "TouristAttraction", name: "Sumela Manastırı" },
    { "@type": "TouristAttraction", name: "Uzungöl" },
    { "@type": "TouristAttraction", name: "Ayder Yaylası" },
    { "@type": "TouristAttraction", name: "Boztepe" },
  ],
  provider: {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}#business`,
    name: "Trabzon Taksi",
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    priceRange: "₺₺",
    telephone: PHONE_SCHEMA,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ortahisar",
      addressLocality: "Trabzon",
      addressRegion: "Trabzon",
      postalCode: "61000",
      addressCountry: "TR",
    },
    geo: { "@type": "GeoCoordinates", latitude: 41.0027, longitude: 39.7168 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    knowsAbout: [
      "Trabzon turizmi",
      "Sumela Manastırı",
      "Uzungöl",
      "Ayder Yaylası",
      "Havalimanı transferi",
      "Şehir içi ulaşım",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Trabzon Taksi hizmetleri",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Havalimanı transferi",
            description:
              "Trabzon Havalimanı'ndan (TZX) şehir merkezi, otel ve tatil destinasyonlarına sabit fiyatlı transfer.",
            areaServed: "Trabzon",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Şehir içi ulaşım",
            description:
              "Ortahisar, Akçaabat, Yomra, Boztepe başta olmak üzere Trabzon içi 7/24 taksi hizmeti.",
            areaServed: "Trabzon",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Özel tur",
            description:
              "Sumela Manastırı, Uzungöl, Ayder Yaylası ve Fırtına Vadisi için tam/yarım günlük özel tur paketleri.",
            areaServed: "Trabzon",
          },
        },
      ],
    },
  },
};

const tickerItems = [
  "Havalimanı transferi",
  "★",
  "Şehir içi ulaşım",
  "★",
  "Sumela Manastırı turu",
  "★",
  "Uzungöl kaçamağı",
  "★",
  "Ayder & Fırtına Vadisi",
  "★",
  "Kurumsal hizmet",
  "★",
  "7/24 nöbetçi",
  "★",
];

type Feature = {
  kicker: string;
  index: string;
  title: string;
  body: string;
  bullets: string[];
  image: { src: StaticImageData; alt: string };
  accent: "yellow" | "ink" | "cream";
  reversed?: boolean;
};

const features: Feature[] = [
  {
    kicker: "Bir dost gibi",
    index: "01",
    title: "Sadece bir taksi değil, Trabzon rehberin.",
    body:
      "Şoförümüz sadece yol bilmez — Trabzon'u bilir. Hangi balıkçı en taze hamsiyi kızartır, hangi saatte Boztepe boş olur, hangi Sumela patikası kısa: sor, söylesin.",
    bullets: [
      "Türkçe · İngilizce konuşan şoför",
      "Yerel tavsiyeler, gizli mekanlar",
      "İstek üzerine ara molalar",
    ],
    image: {
      src: ayasofyaManastiri,
      alt: "Trabzon Ayasofya Camii — şehrin tarihi yüzü",
    },
    accent: "yellow",
  },
  {
    kicker: "Varışından itibaren",
    index: "02",
    title: "Havalimanında, tabelada adını görürsün.",
    body:
      "Uçak inmeden önce şoförün koltuğunda. Bagajını alır, pınarca bir 'hoşgeldin' der, doğrudan otelin önüne bırakır. Meter yok.",
    bullets: [
      "Uçuş takibiyle gecikmelerde ücretsiz bekleme",
      "Çocuk koltuğu · ailecek konfor",
      "Şeffaf fiyatlama",
    ],
    image: {
      src: trabzonMeydan,
      alt: "Trabzon şehir merkezinde meydan, hareketli bir gün",
    },
    accent: "cream",
    reversed: true,
  },
  {
    kicker: "Her an, her yer",
    index: "03",
    title: "Gece yarısı Uzungöl — tek bir aramayla.",
    body:
      "Bir telefon, bir WhatsApp mesajı. 7/24 nöbetçi dispatch. Sumela'ya güneş doğmadan, Ayder'e sis dağılmadan çıkmak istersen — hazırız.",
    bullets: [
      "Ortalama 4 dakika içinde kapıda",
      "Tek aramayla 7/24 hizmet",
      "Kart, nakit, transfer — esnek ödeme",
    ],
    image: {
      src: uzungolManzara,
      alt: "Gece Uzungöl, gölün üzerinde sis",
    },
    accent: "ink",
  },
];

const stats = [
  { value: "10K+", label: "Mutlu müşteri" },
  { value: "50K", label: "Tamamlanan yolculuk" },
  { value: "15", label: "Yıllık birikim" },
  { value: "4.9★", label: "Yolcu memnuniyeti" },
];

const testimonials = [
  {
    quote:
      "Uçağımız 2 saat rötar yaptı, gece yarısı iniş — Mustafa Bey havalimanında, elinde tabelayla bekliyordu. Hiç yorulmadık. Trabzon'a ilk kez gelen biri için tam bir içim rahatlığı.",
    name: "Elif Yıldırım",
    role: "İstanbul · Tatilci",
    city: "TRB ⇄ Ortahisar",
  },
  {
    quote:
      "Sumela ve Uzungöl'ü tek günde bizim ritmimize göre gezdik. Şoförümüz ne çok hızlandırdı ne de acele ettirdi — tam tadında. Fiyatı baştan konuştuk, sonunda hiçbir sürpriz olmadı.",
    name: "Onur & Dilara",
    role: "Ankara · Balayı",
    city: "Sumela turu",
  },
  {
    quote:
      "Kurumsal müşteri için ayrıca teşekkürler. Üç gün boyunca havalimanı–otel–toplantı rotasında bizi hep aynı şoför taşıdı. Temiz araç, profesyonel hizmet, zamanında her şey.",
    name: "Burak Çelik",
    role: "KaradenizTech · CFO",
    city: "3 günlük iş ziyareti",
  },
];

const footerColumns: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}[] = [
  {
    title: "Hizmetler",
    links: [
      { label: "Havalimanı transferi", href: "#hizmetler" },
      { label: "Şehir içi ulaşım", href: "#hizmetler" },
      { label: "Sumela turu", href: "#hizmetler" },
      { label: "Uzungöl kaçamağı", href: "#hizmetler" },
      { label: "Kurumsal hizmet", href: "#hizmetler" },
    ],
  },
  {
    title: "Şirket",
    links: [
      { label: "Tanışalım", href: "#hikaye" },
      { label: "Yorumlar", href: "#yorumlar" },
      { label: "Sorular", href: "#sss" },
      { label: "İletişim", href: "#iletisim" },
    ],
  },
  {
    title: "İletişim",
    links: [
      { label: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
      { label: "WhatsApp", href: WHATSAPP_URL, external: true },
      { label: "Ortahisar, Trabzon", href: "#" },
    ],
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Havalimanından nasıl gidiyoruz?",
    a: "Trabzon Havalimanı'ndan şehir merkezi, Ortahisar, Akçaabat veya Uzungöl gibi destinasyonlara doğrudan ulaştırıyoruz. Fiyatı aramanızda baştan söylüyoruz; sürpriz çıkmaz.",
  },
  {
    q: "Uçağım gecikirse bekleme ücreti alıyor musunuz?",
    a: "Hayır. Uçuşunuzu canlı takip ediyoruz; 60 dakikaya kadar gecikmelerde ek ücret almıyoruz. 60 dakikanın üzerindeki gecikmeler için makul bir bekleme ücreti uygulanabilir ve önceden konuşulur.",
  },
  {
    q: "Yabancı dil biliyor musunuz?",
    a: "Evet. Şoförümüz İngilizce konuşur, gündelik Rusça da idare eder. Rezervasyon sırasında dilinizi belirtmeniz yeterli.",
  },
  {
    q: "Özel tur düzenliyor musunuz? (Sumela, Uzungöl, Ayder)",
    a: "Evet. Sumela Manastırı, Uzungöl, Ayder ve Fırtına Vadisi için tam günlük veya yarım günlük özel turlar düzenliyoruz. Rotayı birlikte oluşturuyoruz; istediğiniz yerlerde mola verip fotoğraf çekebilirsiniz.",
  },
  {
    q: "Ödeme nasıl?",
    a: "Nakit, banka kartı, kredi kartı ve havale/EFT kabul ediyoruz. Şirket faturası da kesebiliyoruz.",
  },
  {
    q: "Çocuk koltuğu bulabilir miyim?",
    a: "Evet. Ücretsiz olarak bebek, çocuk veya yükseltici koltuk sağlıyoruz. Rezervasyon sırasında çocuğunuzun yaşını söylemeniz yeterli.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <>
      <Script
        id="ld-json-taxi-service"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(taxiServiceSchema)}
      </Script>
      <Script
        id="ld-json-faq"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(faqSchema)}
      </Script>

      <SiteNav />

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section
          id="top"
          className="relative isolate overflow-hidden bg-[var(--brand-yellow)] grain pt-2"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[720px] w-[1200px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklab, var(--brand-yellow-soft) 90%, white), transparent 70%)",
            }}
          />

          <div className="relative mx-auto grid max-w-[1480px] gap-10 px-6 pb-16 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-10 lg:pb-24 lg:pt-12">
            <div className="relative z-10 flex flex-col justify-between">
              <div className="flex flex-col gap-7">
                <div className="eyebrow text-[var(--brand-ink)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-ink)]" />
                  Trabzon → Her yere · 7/24
                </div>

                <h1 className="text-display text-[clamp(2.8rem,7vw,6rem)] text-[var(--brand-ink)] text-balance">
                  Sadece bir taksi değil.
                  <br />
                  <span className="italic font-light">Trabzon&apos;u bilen</span>{" "}
                  <span className="relative inline-block">
                    bir dost.
                    <svg
                      aria-hidden
                      viewBox="0 0 320 22"
                      className="absolute -bottom-2 left-0 w-full"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M4 14 C 80 2, 170 22, 316 8"
                        fill="none"
                        stroke="var(--brand-ink)"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>

                <p className="max-w-xl text-lg leading-relaxed text-[color-mix(in_oklab,var(--brand-ink)_80%,transparent)]">
                  Havalimanı transferi, şehir içi ulaşım ve Karadeniz&apos;in
                  saklı güzellikleri için özel turlar. Deneyimli şoför, güvenli
                  yolculuk.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href="tel:+905393132993"
                    className="group relative inline-flex items-center gap-3 rounded-full bg-[var(--brand-ink)] py-2 pl-2 pr-6 text-[var(--brand-cream)] transition-transform hover:-translate-y-0.5"
                  >
                    <span
                      className="grid size-12 place-items-center rounded-full bg-[var(--brand-yellow)] text-[var(--brand-ink)] animate-ring"
                      aria-hidden
                    >
                      <Phone className="size-5" strokeWidth={2.6} />
                    </span>
                    <span className="flex flex-col text-left leading-tight">
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--brand-cream)_60%,transparent)]">
                        Hemen ara · ücretsiz
                      </span>
                      <span className="font-mono text-lg font-semibold tabular-nums">
                        +90 539 313 29 93
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-5 translate-x-0 opacity-60 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden
                    />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                  <div className="flex items-center gap-2 text-sm text-[var(--brand-ink)]">
                    <span className="flex items-center gap-0.5" aria-hidden>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 fill-[var(--brand-ink)] stroke-[var(--brand-ink)]"
                        />
                      ))}
                    </span>
                    <span className="font-semibold">4.9</span>
                    <span className="text-[color-mix(in_oklab,var(--brand-ink)_65%,transparent)]">
                      · 2.500+ yorum
                    </span>
                  </div>
                  <div className="h-4 w-px bg-[color-mix(in_oklab,var(--brand-ink)_25%,transparent)]" />
                  <div className="text-sm text-[var(--brand-ink)]">
                    <span className="font-semibold">15 yıl</span>{" "}
                    <span className="text-[color-mix(in_oklab,var(--brand-ink)_65%,transparent)]">
                      Trabzon&apos;da hizmet
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-12 hidden items-center gap-3 text-[var(--brand-ink)] lg:flex">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-4 animate-bounce"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
                <span className="text-xs font-medium uppercase tracking-[0.22em]">
                  Aşağı kaydır
                </span>
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <div className="absolute inset-0">
                <div className="absolute right-0 top-0 h-[88%] w-[90%] rotate-[3deg] overflow-hidden rounded-[28px] border border-[color-mix(in_oklab,var(--brand-ink)_15%,transparent)] shadow-[0_30px_60px_-20px_color-mix(in_oklab,var(--brand-ink)_45%,transparent)]">
                  <Image
                    src={sumelaManastiri}
                    alt="Sumela Manastırı'nın kayalıkta süzülen silueti, ardında Karadeniz dağları"
                    fill
                    priority
                    sizes="(min-width: 1024px) 620px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_oklab,var(--brand-ink)_35%,transparent)] to-transparent" />
                </div>

                <div className="absolute -left-2 bottom-0 w-[58%] -rotate-[4deg] rounded-[22px] border border-[color-mix(in_oklab,var(--brand-ink)_15%,transparent)] bg-[var(--brand-cream)] p-3 shadow-[0_20px_40px_-15px_color-mix(in_oklab,var(--brand-ink)_50%,transparent)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
                    <Image
                      src={trabzonMeydan}
                      alt="Trabzon meydanından bir an — şehrin gündelik nabzı"
                      fill
                      sizes="(min-width: 1024px) 280px, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-3 pb-1 text-[var(--brand-ink)]">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
                      Ortahisar · 02:14
                    </span>
                    <span className="font-mono text-[10px] tabular-nums">
                      № 462
                    </span>
                  </div>
                </div>

                <div className="absolute right-4 bottom-6 flex items-center gap-3 rounded-2xl bg-[var(--brand-ink)] px-4 py-3 text-[var(--brand-cream)] shadow-[0_20px_40px_-15px_color-mix(in_oklab,var(--brand-ink)_60%,transparent)]">
                  <div className="grid size-10 place-items-center rounded-xl bg-[var(--brand-yellow)] text-[var(--brand-ink)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="size-5"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="font-mono text-xs text-[color-mix(in_oklab,var(--brand-cream)_60%,transparent)]">
                      Ortalama varış
                    </span>
                    <span className="text-display-wide text-xl">4 dk 38 sn</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="h-3 checker-sm text-[var(--brand-ink)]"
              aria-hidden
            />
          </div>
        </section>

        {/* Services ticker */}
        <div className="relative overflow-hidden border-y border-[color-mix(in_oklab,var(--brand-ink)_12%,transparent)] bg-[var(--brand-ink)] text-[var(--brand-cream)]">
          <div className="flex whitespace-nowrap py-5 will-change-transform animate-marquee">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center text-display-wide text-3xl md:text-4xl lg:text-5xl"
              >
                {item === "★" ? (
                  <span className="text-[var(--brand-yellow)]">★</span>
                ) : (
                  item
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <section
          id="hizmetler"
          className="relative bg-[var(--brand-cream)] py-20 lg:py-32"
        >
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
            <div className="mb-16 flex flex-col items-start gap-4 lg:mb-24 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="eyebrow mb-4 text-[var(--brand-muted)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-yellow)]" />
                  Neden Trabzon Taksi
                </div>
                <h2 className="text-display text-[clamp(2rem,4.5vw,3.75rem)] text-balance">
                  Başka taksilerden{" "}
                  <span className="italic font-light">farklı olmak</span> için
                  üç basit söz.
                </h2>
              </div>
              <p className="max-w-md text-base text-[var(--brand-muted)]">
                Üç söz — ve arkasında yıllardır kendi şehrinde çalışan,
                yolcusunu misafir bilen bir şoför.
              </p>
            </div>

            <div className="flex flex-col gap-20 lg:gap-32">
              {features.map((feature) => {
                const {
                  kicker,
                  index,
                  title,
                  body,
                  bullets,
                  image,
                  accent,
                  reversed,
                } = feature;
                return (
                  <article
                    key={index}
                    className="grid gap-10 lg:grid-cols-12 lg:gap-14"
                  >
                    <div
                      className={
                        reversed
                          ? "lg:order-2 lg:col-span-6 lg:col-start-7"
                          : "lg:col-span-6"
                      }
                    >
                      <div
                        className={
                          "relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-[color-mix(in_oklab,var(--brand-ink)_12%,transparent)] " +
                          (accent === "yellow"
                            ? "bg-[var(--brand-yellow)]"
                            : accent === "ink"
                              ? "bg-[var(--brand-ink)]"
                              : "bg-[var(--brand-cream)]")
                        }
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 620px, 100vw"
                          className={
                            "object-cover transition-transform duration-[1500ms] ease-out hover:scale-[1.03] " +
                            (accent === "ink" ? "opacity-90" : "")
                          }
                        />
                        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[var(--brand-cream)] px-3 py-1.5 text-[var(--brand-ink)]">
                          <span className="size-1.5 rounded-full bg-[var(--brand-yellow)]" />
                          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
                            {kicker}
                          </span>
                        </div>
                        <div className="absolute bottom-5 right-5 text-display text-[clamp(3rem,8vw,5rem)] text-[var(--brand-cream)] opacity-90 mix-blend-difference">
                          {index}
                        </div>
                      </div>
                    </div>

                    <div
                      className={
                        "flex flex-col justify-center " +
                        (reversed
                          ? "lg:col-span-5 lg:col-start-1 lg:row-start-1"
                          : "lg:col-span-5 lg:col-start-8")
                      }
                    >
                      <h3 className="text-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-[var(--brand-ink)] text-balance">
                        {title}
                      </h3>
                      <p className="mt-5 text-lg leading-relaxed text-[var(--brand-muted)]">
                        {body}
                      </p>
                      <ul className="mt-7 flex flex-col gap-3">
                        {bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-[var(--brand-ink)]"
                          >
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--brand-yellow)]">
                              <Check className="size-3" strokeWidth={3} />
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section
          id="hikaye"
          className="relative isolate overflow-hidden bg-[var(--brand-ink)] py-20 text-[var(--brand-cream)] lg:py-28"
        >
          <div className="absolute inset-0 opacity-[0.07]">
            <Image
              src={uzungolManzara}
              alt=""
              fill
              aria-hidden
              className="object-cover"
            />
          </div>

          <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10">
            <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <div>
                <div className="eyebrow mb-5 text-[var(--brand-yellow)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-yellow)]" />
                  2009&apos;dan beri Trabzon&apos;da
                </div>
                <h2 className="text-display text-[clamp(2rem,4.8vw,4rem)] text-balance">
                  Her köşeyi bilen,{" "}
                  <span className="italic font-light text-[var(--brand-yellow)]">
                    her yolcuyu
                  </span>{" "}
                  hatırlayan bir şoför.
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[color-mix(in_oklab,var(--brand-cream)_75%,transparent)]">
                  Trabzon Taksi, küçük bir durakta başladı. Tek bir taksi, tek
                  bir şoför — ama şehrin her köşesini bilen, misafirini
                  karşılayan, yorgunu dinleyen bir dost.
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-10">
                {stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="relative border-t border-[color-mix(in_oklab,var(--brand-cream)_18%,transparent)] pt-5"
                  >
                    <span className="absolute -top-px left-0 h-px w-10 bg-[var(--brand-yellow)]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--brand-cream)_55%,transparent)]">
                      /0{i + 1}
                    </span>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="mt-3 text-display text-[clamp(2.75rem,6vw,5.25rem)] leading-none text-[var(--brand-cream)]">
                      {stat.value}
                    </dd>
                    <p className="mt-2 text-sm text-[color-mix(in_oklab,var(--brand-cream)_70%,transparent)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="yorumlar"
          className="relative bg-[var(--brand-cream)] py-20 lg:py-32"
        >
          <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
            <div className="mb-14 flex flex-col items-start gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="eyebrow mb-4 text-[var(--brand-muted)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-yellow)]" />
                  Yolcularımız anlatıyor
                </div>
                <h2 className="text-display text-[clamp(2rem,4.5vw,3.75rem)] text-balance">
                  2.500+ yorum,{" "}
                  <span className="italic font-light">bir ortalama:</span>{" "}
                  <span className="inline-flex items-center gap-2">
                    4.9
                    <Star
                      className="size-8 fill-[var(--brand-yellow)] stroke-[var(--brand-ink)]"
                      strokeWidth={2}
                    />
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-base text-[var(--brand-muted)]">
                Google, TripAdvisor ve kendi müşteri formlarımızdan derlenmiş,
                üzerinden kelime bile değiştirmediğimiz gerçek yorumlar.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <figure
                  key={t.name}
                  className={
                    "relative flex flex-col justify-between rounded-[24px] border border-[color-mix(in_oklab,var(--brand-ink)_14%,transparent)] p-7 transition-transform hover:-translate-y-1 " +
                    (i === 1 ? "bg-[var(--brand-yellow)]" : "bg-white")
                  }
                >
                  <div
                    aria-hidden
                    className="text-display absolute -top-6 left-6 text-[5rem] leading-none text-[var(--brand-ink)]"
                    style={{ opacity: i === 1 ? 1 : 0.08 }}
                  >
                    &ldquo;
                  </div>
                  <blockquote className="relative mt-6 text-[15px] leading-relaxed text-[var(--brand-ink)]">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center justify-between border-t border-[color-mix(in_oklab,var(--brand-ink)_14%,transparent)] pt-4">
                    <div className="flex flex-col leading-tight">
                      <span className="text-display-wide text-[15px] text-[var(--brand-ink)]">
                        {t.name}
                      </span>
                      <span className="mt-0.5 text-xs text-[color-mix(in_oklab,var(--brand-ink)_60%,transparent)]">
                        {t.role}
                      </span>
                    </div>
                    <span className="rounded-full bg-[var(--brand-ink)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--brand-cream)]">
                      {t.city}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <FaqSection items={faqItems} />

        {/* Final CTA */}
        <section
          id="iletisim"
          className="relative isolate overflow-hidden bg-[var(--brand-yellow)] grain py-20 lg:py-28"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-20 h-40 checker-sm text-[var(--brand-ink)] opacity-10"
          />

          <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <div className="eyebrow mb-5 text-[var(--brand-ink)]">
                  <span className="size-1.5 rounded-full bg-[var(--brand-ink)]" />
                  Yola çıkmaya hazır mısın?
                </div>
                <h2 className="text-display text-[clamp(2.5rem,6vw,5.5rem)] text-[var(--brand-ink)] text-balance">
                  Bir arama,{" "}
                  <span className="italic font-light">dört dakika,</span>
                  <br />
                  kapının önü.
                </h2>
                <p className="mt-6 max-w-xl text-lg text-[color-mix(in_oklab,var(--brand-ink)_75%,transparent)]">
                  Tek numara, tek insan, tek söz: geldik. 7/24 nöbetteyiz — gece
                  yarısı Uzungöl, sabahın beşi havalimanı, aralarında bir yer
                  fark etmez.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href="tel:+905393132993"
                  className="group relative flex items-center justify-between gap-4 rounded-2xl bg-[var(--brand-ink)] p-3 pr-6 text-[var(--brand-cream)] shadow-[0_24px_50px_-24px_color-mix(in_oklab,var(--brand-ink)_60%,transparent)] transition-transform hover:-translate-y-1"
                >
                  <span className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-xl bg-[var(--brand-yellow)] text-[var(--brand-ink)] animate-ring">
                      <Phone className="size-6" strokeWidth={2.5} />
                    </span>
                    <span className="flex flex-col text-left leading-tight">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--brand-cream)_60%,transparent)]">
                        Hemen ara · ücretsiz
                      </span>
                      <span className="font-mono text-xl font-semibold tabular-nums">
                        +90 539 313 29 93
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="https://wa.me/905393132993"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between gap-4 rounded-2xl border-2 border-[var(--brand-ink)] p-3 pr-6 text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-ink)] hover:text-[var(--brand-cream)]"
                >
                  <span className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-xl bg-[var(--brand-ink)] text-[var(--brand-yellow)] transition-colors group-hover:bg-[var(--brand-yellow)]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-6"
                        aria-hidden
                      >
                        <path d="M20.52 3.48A11.9 11.9 0 0 0 12.04 0C5.47 0 .13 5.33.13 11.9c0 2.1.55 4.13 1.6 5.93L0 24l6.35-1.67a11.83 11.83 0 0 0 5.69 1.45h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.43-8.4ZM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.83 9.83 0 0 1-1.5-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49 0 1.47 1.08 2.9 1.22 3.1.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                    </span>
                    <span className="flex flex-col text-left leading-tight">
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--brand-ink)_55%,transparent)] transition-colors group-hover:text-[color-mix(in_oklab,var(--brand-cream)_60%,transparent)]">
                        WhatsApp · anında cevap
                      </span>
                      <span className="text-xl font-semibold">
                        WhatsApp&apos;tan yaz
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-[var(--brand-ink)] text-[var(--brand-cream)]">
        <div className="mx-auto max-w-[1480px] px-6 pb-10 pt-20 lg:px-10 lg:pt-28">
          <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div className="flex flex-col gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoCream.src}
                alt="Trabzonda Taksi"
                width={1480}
                height={760}
                className="h-14 w-auto select-none lg:h-16"
                draggable={false}
              />
              <p className="max-w-sm text-sm leading-relaxed text-[color-mix(in_oklab,var(--brand-cream)_72%,transparent)]">
                Trabzon&apos;un her köşesini bilen bir şoförle, 7/24 güvenli
                yolculuk. Tek bir taksiyiz — ama binlerce yolcunun ilk
                tercihiyiz.
              </p>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--brand-cream)_55%,transparent)]">
                  {column.title}
                </h4>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1.5 text-sm text-[var(--brand-cream)] transition-colors hover:text-[var(--brand-yellow)]"
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-24 overflow-hidden">
            <p
              aria-hidden
              className="text-display whitespace-nowrap text-[clamp(4rem,14vw,12rem)] leading-none text-[var(--brand-yellow)]"
              style={{ letterSpacing: "-0.05em" }}
            >
              TRABZON TAKSİ
            </p>
          </div>

          <div className="mt-10 flex flex-col-reverse items-start gap-4 border-t border-[color-mix(in_oklab,var(--brand-cream)_15%,transparent)] pt-6 text-xs text-[color-mix(in_oklab,var(--brand-cream)_55%,transparent)] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Trabzon Taksi — Tüm hakları saklıdır.</p>
            <div className="flex items-center gap-5">
              <a
                href={`tel:${PHONE_TEL}`}
                className="font-mono tabular-nums hover:text-[var(--brand-yellow)] transition-colors"
              >
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--brand-yellow)] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
