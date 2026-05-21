import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Briefcase,
  Package,
  Wallet,
  ShieldCheck,
  Code2,
  Database,
  Server,
  Network,
  Container,
  FileText,
  ExternalLink,
  ArrowRight,
  FolderOpen,
  Globe,
  Phone,
  Mail,
  MapPin,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Раскрытие информации | ООО «ФТС»",
  description:
    "Сведения, раскрываемые ООО «ФТС» в соответствии с требованиями к российским разработчикам программного обеспечения.",
}

const PRIMARY = "rgb(190, 18, 18)"
const PRIMARY_BG = "rgba(190, 18, 18, 0.1)"

const anchors = [
  { id: "organization", label: "Сведения об организации" },
  { id: "activities", label: "Виды деятельности в области ИТ" },
  { id: "products", label: "Продукты, работы и услуги" },
  { id: "pricing", label: "Стоимость" },
  { id: "rights", label: "Исключительные права" },
  { id: "tech", label: "Технологический стек" },
  { id: "registry", label: "Реестр российского ПО" },
  { id: "documents", label: "Документы и сертификаты" },
  { id: "availability", label: "Доступность информации" },
]

function SectionHeader({
  icon: Icon,
  number,
  title,
  description,
}: {
  icon: any
  number: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-8 flex items-start gap-4">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
        style={{ background: PRIMARY_BG }}
      >
        <Icon className="h-6 w-6" style={{ color: PRIMARY }} />
      </div>
      <div className="flex-1">
        <div className="text-xs font-mono font-semibold tracking-wider text-muted-foreground">
          БЛОК {number}
        </div>
        <h2 className="mt-1 text-2xl font-bold md:text-3xl text-balance">{title}</h2>
        {description && <p className="mt-2 text-muted-foreground text-pretty">{description}</p>}
        <div className="mt-3 h-1 w-20" style={{ background: PRIMARY }} />
      </div>
    </div>
  )
}

export default function DisclosurePage() {
  const activities = [
    { code: "1.01", title: "Проектирование и разработка программ для ЭВМ, баз данных" },
    { code: "2.01", title: "Реализация программ для ЭВМ, баз данных собственного проектирования" },
    {
      code: "3.01",
      title:
        "Оказание услуг (выполнение работ) по внедрению, сопровождению, тестированию и технической поддержке программ для ЭВМ, баз данных",
    },
    {
      code: "8.01",
      title:
        "Оказание услуг по обработке информации, предоставлению вычислительной мощности, размещению информации в информационных системах, постоянно подключённых к сети Интернет",
    },
  ]

  const products = [
    {
      title: "Корпоративные информационные системы",
      description:
        "Биллинговые системы, системы управления взаимоотношениями с клиентами (CRM), личные кабинеты, системы поддержки бизнеса и операционной деятельности (BSS/OSS) для телеком-операторов.",
    },
    {
      title: "Виртуальная АТС",
      description:
        "Виртуальная АТС и IN-платформа с гибкими сценариями маршрутизации, записью разговоров, статистикой вызовов, голосовым меню и интеграциями.",
    },
    {
      title: "Решения на основе искусственного интеллекта",
      description:
        "Речевая аналитика на базе искусственного интеллекта: распознавание речи, транскрибация, оценка качества общения и рекомендации по улучшению качества обслуживания и росту продаж.",
    },
    {
      title: "Системная интеграция",
      description:
        "Интеграции с CRM-системами, ERP-системами, операторами связи, платёжными системами и государственными информационными системами, включая Госуслуги, СМЭВ и Госключ.",
    },
    {
      title: "MVNO/MVNE-платформы",
      description: "Построение виртуальных операторов мобильной связи и управление партнёрской экосистемой.",
    },
    {
      title: "Инфраструктура и поддержка",
      description: "Консалтинг, внедрение, техническая поддержка и эксплуатация решений под ключ.",
    },
  ]

  const tariffs = [
    {
      name: "Базовый",
      price: "900 ₽/мес",
      features: ["до 3 сотрудников", "1 городской номер", "базовая маршрутизация", "статистика вызовов"],
    },
    {
      name: "Бизнес",
      price: "2 490 ₽/мес",
      features: [
        "до 15 сотрудников",
        "голосовое меню (IVR)",
        "запись разговоров",
        "распределение вызовов",
        "интеграция с CRM-системами",
      ],
    },
    {
      name: "Корпоративный",
      price: "4 900 ₽/мес",
      features: [
        "неограниченное количество сотрудников",
        "SIP / SIM / 8-800",
        "программный интерфейс (API)",
        "расширенные интеграции",
      ],
    },
  ]

  const addons = [
    { name: "Дополнительный городской номер", price: "400 ₽/мес" },
    { name: "Номер 8-800", price: "950 ₽/мес" },
    { name: "Расшифровка разговоров на базе искусственного интеллекта", price: "990 ₽/мес" },
    { name: "Расширенное хранение записей", price: "300 ₽/мес" },
  ]

  const techStack = [
    {
      icon: Server,
      title: "Серверные операционные системы",
      items: ["Debian Linux", "иные Linux-совместимые операционные системы"],
    },
    {
      icon: Database,
      title: "Системы управления базами данных",
      items: ["PostgreSQL"],
    },
    {
      icon: Code2,
      title: "Языки программирования и серверные технологии",
      items: ["Java", "JavaScript / TypeScript", "PHP", "Python", "SQL", "Node.js"],
    },
    {
      icon: Code2,
      title: "Технологии веб-разработки и интерфейсов",
      items: ["React", "Next.js", "HTML5 / CSS3", "REST API", "WebSocket"],
    },
    {
      icon: Network,
      title: "Интеграционные и телекоммуникационные протоколы",
      items: ["SIP / VoIP", "HTTP API", "SOAP / REST / JSON / XML"],
    },
    {
      icon: Container,
      title: "Средства контейнеризации и автоматизации развёртывания",
      items: [
        "Docker",
        "Git",
        "CI/CD — непрерывная интеграция и доставка",
        "средства мониторинга и логирования на базе Linux",
      ],
    },
  ]

  const orgInfo = [
    {
      label: "Полное наименование",
      value: "Общество с ограниченной ответственностью «Фьюче Текнолоджи Солюшинс»",
    },
    { label: "Краткое наименование", value: "ООО «ФТС»" },
    {
      label: "Адрес в пределах места нахождения",
      value:
        "127018, г. Москва, вн.тер.г. муниципальный округ Марьина Роща, пр-д 3-й Марьиной Рощи, д. 40, стр. 1, этаж 2, помещ. II, ком. 1, кабинет 3",
      icon: MapPin,
    },
    { label: "ИНН", value: "7715563903" },
    { label: "ОКВЭД", value: "62.01 — Разработка компьютерного программного обеспечения" },
    { label: "E-mail", value: "sales@fts24.ru", href: "mailto:sales@fts24.ru", icon: Mail },
  ]

  const phones = [
    { label: "8 800 10 10 350", href: "tel:88001010350" },
    { label: "+7 495 10 10 350", href: "tel:+74951010350" },
    { label: "+7 495 308 04 55", href: "tel:+74953080455" },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-muted/30 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              Официальный раздел
            </Badge>
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
              Раскрытие информации
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl text-pretty">
              Сведения об ООО «ФТС», программных продуктах, стоимости, правах на программное обеспечение,
              технологическом стеке и документах в соответствии с требованиями к российским разработчикам
              программного обеспечения.
            </p>
          </div>
        </div>
      </section>

      {/* Anchor Navigation */}
      <section className="border-b border-border bg-muted/20 py-4 sticky top-16 z-40 backdrop-blur supports-[backdrop-filter]:bg-muted/40">
        <div className="container mx-auto px-4">
          <nav className="flex flex-wrap justify-center gap-2 text-sm" aria-label="Содержание страницы">
            {anchors.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {a.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="mx-auto max-w-5xl space-y-20">
          {/* БЛОК 1. Сведения об организации */}
          <section id="organization">
            <SectionHeader icon={Building2} number="1" title="Сведения об организации" />

            <Card>
              <CardContent className="p-6 md:p-8">
                <dl className="grid gap-4 sm:grid-cols-[260px_1fr] text-sm">
                  {orgInfo.map((row, idx) => (
                    <div key={idx} className="contents">
                      <dt className="font-medium text-muted-foreground">{row.label}:</dt>
                      <dd className="font-medium">
                        {row.href ? (
                          <a href={row.href} className="hover:underline" style={{ color: PRIMARY }}>
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                  <dt className="font-medium text-muted-foreground">Телефоны:</dt>
                  <dd className="space-y-1">
                    {phones.map((p, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                        <a href={p.href} className="font-medium hover:underline">
                          {p.label}
                        </a>
                      </div>
                    ))}
                  </dd>
                </dl>
              </CardContent>
            </Card>
          </section>

          {/* БЛОК 2. Виды деятельности */}
          <section id="activities">
            <SectionHeader
              icon={Briefcase}
              number="2"
              title="Виды деятельности в области информационных технологий"
              description="ООО «ФТС» осуществляет деятельность в области информационных технологий в соответствии с перечнем видов деятельности, утверждённым Приказом Минцифры России № 449, включая:"
            />

            <div className="grid gap-4 md:grid-cols-2">
              {activities.map((a) => (
                <Card key={a.code}>
                  <CardContent className="flex items-start gap-4 p-5">
                    <div
                      className="flex h-12 w-14 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold"
                      style={{ background: PRIMARY_BG, color: PRIMARY }}
                    >
                      {a.code}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{a.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* БЛОК 3. Продукты */}
          <section id="products">
            <SectionHeader
              icon={Package}
              number="3"
              title="Описание реализуемых и разрабатываемых продуктов, работ и услуг"
              description="ООО «ФТС» разрабатывает, реализует, внедряет и сопровождает программные решения для телекоммуникационных компаний и бизнеса."
            />

            <div className="grid gap-4 md:grid-cols-2">
              {products.map((p, i) => (
                <Card key={i} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
                        style={{ background: PRIMARY_BG, color: PRIMARY }}
                      >
                        {i + 1}
                      </span>
                      <h3 className="font-semibold">{p.title}</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <Link href="/services">
                  Подробнее об услугах <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/vats">
                  Подробнее о ВАТС <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/pricing">
                  Подробнее о тарифах <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>

          {/* БЛОК 4. Стоимость */}
          <section id="pricing">
            <SectionHeader icon={Wallet} number="4" title="Стоимость программных решений и услуг" />

            <div className="mb-6">
              <h3 className="mb-4 text-xl font-semibold">Виртуальная АТС</h3>
              <div className="grid gap-4 lg:grid-cols-3">
                {tariffs.map((t, idx) => (
                  <Card key={idx} className={idx === 1 ? "border-2" : ""} style={idx === 1 ? { borderColor: PRIMARY } : undefined}>
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <div className="text-sm font-medium text-muted-foreground">Тариф «{t.name}»</div>
                        <div className="mt-1 text-3xl font-bold">{t.price}</div>
                      </div>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Включено:
                      </div>
                      <ul className="space-y-2">
                        {t.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                              style={{ background: PRIMARY }}
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Дополнительные услуги
              </h4>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {addons.map((a, idx) => (
                  <div key={idx} className="rounded-lg border border-border bg-muted/30 p-4">
                    <div className="text-sm text-muted-foreground">{a.name}</div>
                    <div className="mt-1 font-semibold">{a.price}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-lg border border-border bg-muted/30 p-5 text-sm text-muted-foreground leading-relaxed"
              style={{ borderLeftWidth: "4px", borderLeftColor: PRIMARY }}
            >
              Цены на сайте ООО «ФТС» указаны в отношении услуг и программных решений ООО «ФТС». Цены на сайтах
              партнёров и дистрибьюторов являются ценами соответствующих партнёров и могут отличаться.
            </div>

            <div className="mt-6">
              <Button asChild>
                <Link href="/pricing">
                  Полная страница тарифов <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </section>

          {/* БЛОК 5. Исключительные права */}
          <section id="rights">
            <SectionHeader
              icon={ShieldCheck}
              number="5"
              title="Исключительные права и порядок предоставления прав использования"
            />

            <Card>
              <CardContent className="space-y-4 p-6 md:p-8">
                <p className="leading-relaxed text-muted-foreground">
                  Исключительные права на программные продукты, разработанные ООО «ФТС», включая программу для ЭВМ
                  «Виртуальная АТС», принадлежат Обществу с ограниченной ответственностью «Фьюче Текнолоджи
                  Солюшинс».
                </p>
                <p className="leading-relaxed text-muted-foreground">
                  Право использования программных продуктов предоставляется на основании лицензионного договора
                  путём предоставления удалённого доступа посредством информационно-телекоммуникационных сетей,
                  включая сеть Интернет, а также в составе программно-аппаратных комплексов, интеграционных модулей
                  и корпоративных инсталляций по индивидуальным условиям лицензирования.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* БЛОК 6. Технологический стек */}
          <section id="tech">
            <SectionHeader
              icon={Code2}
              number="6"
              title="Используемый технологический стек разработки и сопровождения программного обеспечения"
              description="При разработке, внедрении и сопровождении программных продуктов компания использует импортонезависимый технологический стек, соответствующий требованиям к отечественному программному обеспечению."
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {techStack.map((cat, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-border bg-muted/20 p-5"
                  style={{ borderTopWidth: "3px", borderTopColor: PRIMARY }}
                >
                  <div className="mb-3 flex items-center gap-3">
                    <cat.icon className="h-5 w-5" style={{ color: PRIMARY }} />
                    <h4 className="text-sm font-semibold">{cat.title}</h4>
                  </div>
                  <ul className="space-y-1.5">
                    {cat.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ background: "rgba(190, 18, 18, 0.6)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div
              className="mt-6 rounded-lg border border-border bg-muted/30 p-5 text-sm leading-relaxed text-muted-foreground"
              style={{ borderLeftWidth: "4px", borderLeftColor: PRIMARY }}
            >
              Используемые технологии не имеют ограничений по лицензированию, не требуют приобретения иностранного
              программного обеспечения и обеспечивают полный контроль над исходным кодом и данными.
            </div>
          </section>

          {/* БЛОК 7. Реестр российского ПО */}
          <section id="registry">
            <SectionHeader
              icon={FileText}
              number="7"
              title="Регистрация программного обеспечения в реестре российского ПО"
            />

            <Card>
              <CardContent className="p-6 md:p-8">
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Программа «Виртуальная АТС» зарегистрирована в Едином реестре российских программ для электронных
                  вычислительных машин и баз данных.
                </p>
                <div
                  className="my-6 rounded-lg border border-border bg-muted/30 p-5"
                  style={{ borderLeftWidth: "4px", borderLeftColor: PRIMARY }}
                >
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Реестровая запись
                      </div>
                      <div className="mt-1 text-lg font-bold">№ 8839 от 21.01.2021</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Основание
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">
                        приказ Министерства цифрового развития, связи и массовых коммуникаций Российской Федерации
                        от 21.01.2021 № 19
                      </div>
                    </div>
                  </div>
                </div>
                <Button asChild>
                  <a href="https://reestr.digital.gov.ru/reestr/310189/" target="_blank" rel="noopener noreferrer">
                    Смотреть запись в реестре
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </section>

          {/* БЛОК 8. Документы и сертификаты */}
          <section id="documents">
            <SectionHeader icon={FolderOpen} number="8" title="Документы и сертификаты" />

            <Card>
              <CardContent className="p-6 md:p-8">
                <p className="mb-6 leading-relaxed text-muted-foreground">
                  Документы, сертификаты, политики и инструкции размещены в отдельном разделе сайта и доступны без
                  регистрации.
                </p>
                <Button asChild>
                  <Link href="/docs">
                    Перейти в раздел «Документы» <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </section>

          {/* БЛОК 9. Доступность информации */}
          <section id="availability">
            <SectionHeader icon={Globe} number="9" title="Доступность информации" />

            <Card>
              <CardContent className="p-6 md:p-8">
                <p className="leading-relaxed text-muted-foreground">
                  Официальный сайт ООО «ФТС» функционирует в круглосуточном режиме и обеспечивает свободный доступ к
                  размещённым документам и информации без необходимости регистрации или предоставления персональных
                  данных.
                </p>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </main>
  )
}
