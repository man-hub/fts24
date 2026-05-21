import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Users,
  BarChart3,
  Cloud,
  Shield,
  Zap,
  Network,
  Headphones,
  ArrowRight,
  Check,
  PhoneCall,
  Bot,
  Clock,
  TrendingUp,
  Globe,
  Target,
  Activity,
  BarChart,
  Database,
  MousePointerClick,
  Building2,
  Voicemail,
  Megaphone,
} from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Виртуальная АТС — ООО «ФТС»",
  description:
    "Облачная виртуальная АТС для бизнеса. Многоканальные номера, IVR, запись разговоров, интеграция с CRM. Готовое решение для контакт-центров",
}

export default function VATSPage() {
  const features = [
    {
      icon: Phone,
      title: "Многоканальные номера",
      description: "Неограниченное количество линий и одновременных звонков",
      link: "/vats/multichannel-numbers",
    },
    {
      icon: Users,
      title: "Гибкое управление",
      description: "Простое добавление сотрудников, отделов и правил маршрутизации",
      link: "/vats/management",
    },
    {
      icon: BarChart3,
      title: "Детальная аналитика",
      description: "Отчеты по звонкам, продуктивности операторов и качеству обслуживания",
      link: "/vats/analytics",
    },
    {
      icon: PhoneCall,
      title: "Запись разговоров",
      description: "Автоматическая запись и хранение всех звонков с быстрым поиском",
      link: "/vats/call-recording",
    },
    {
      icon: Network,
      title: "Интеграция с CRM",
      description: "API для интеграции с любыми CRM и бизнес-системами",
      link: "/vats/crm-integration",
    },
    {
      icon: Bot,
      title: "Умный IVR",
      description: "Голосовое меню с распознаванием речи и интеллектуальной маршрутизацией",
      link: "/vats/ivr",
    },
    {
      icon: Shield,
      title: "Безопасность",
      description: "Двухфакторная авторизация, черные и белые списки, разрешенные сети IP",
      link: "/vats/security",
    },
    {
      icon: Cloud,
      title: "Облачное решение",
      description: "Без покупки оборудования, работает через интернет из любой точки",
      link: "/vats/cloud",
    },
    {
      icon: Voicemail,
      title: "Голосовая почта",
      description: "Прием голосовых сообщений от клиентов, уведомления на email",
      link: "/vats/voice-mail",
    },
    {
      icon: Megaphone,
      title: "Аудио-оповещение",
      description: "Массовые исходящие обзвоны с голосовыми сообщениями",
      link: "/vats/audio-notify",
    },
    {
      icon: MousePointerClick,
      title: "Виджет обратного звонка",
      description: "Кнопка на сайте для быстрой связи с клиентами",
      link: "/vats/callback-widget",
    },
    {
      icon: Headphones,
      title: "Решения для контакт-центра",
      description: "Очереди, распределение нагрузки, мониторинг качества",
      link: "/vats/contact-center",
    },
  ]

  const successBenefits = [
    {
      icon: Clock,
      title: "Экономия времени",
      description: "Включение в работу всех сотрудников, вовлечённых в обслуживание клиентов",
    },
    {
      icon: TrendingUp,
      title: "Увеличение потока клиентов",
      description: "Ни один звонок не остаётся без ответа, каждое обращение под контролем",
    },
    {
      icon: Globe,
      title: "Мобильность офиса",
      description: "Работа из любого города, распределённые команды, единое рабочее пространство",
    },
    {
      icon: Target,
      title: "Эффективность сотрудников",
      description: "Равномерное распределение звонков и нагрузки между операторами",
    },
    {
      icon: Activity,
      title: "Контроль каждого этапа",
      description: "Оценка скриптов и качества общения, рост лояльности клиентов",
    },
    {
      icon: BarChart,
      title: "Результативность рекламы",
      description: "Отслеживание количества звонков и конверсии по каждому источнику",
    },
    {
      icon: MousePointerClick,
      title: "Простота использования",
      description: "Быстрая настройка через интуитивный личный кабинет",
    },
    {
      icon: Building2,
      title: "Доступность для всех",
      description: "Для малого, среднего и крупного бизнеса, ИП, самозанятых, юр. и физлиц",
    },
  ]

  const benefits = [
    "Запуск за 1 день без покупки оборудования",
    "Снижение расходов на связь до 70%",
    "Масштабирование по требованию",
    "Работа сотрудников из любой точки мира",
    "Интеграция с существующими системами",
    "Техподдержка 24/7",
  ]

  const useCases = [
    {
      title: "Контакт-центры",
      description: "Профессиональные решения для входящих и исходящих звонков с продвинутой аналитикой",
      icon: Headphones,
    },
    {
      title: "Продажи и поддержка",
      description: "Управление звонками клиентов, интеграция с CRM-системами (системами управления взаимоотношениями с клиентами), контроль качества",
      icon: Users,
    },
    {
      title: "Удаленные команды",
      description: "Единая телефония для распределенных офисов и удаленных сотрудников",
      icon: Network,
    },
    {
      title: "Крупный бизнес (Enterprise)",
      description: "Масштабируемые решения для крупных компаний с тысячами сотрудников",
      icon: Zap,
    },
  ]

  const pricing = [
    {
      name: "Базовый",
      price: "900 ₽",
      period: "в месяц",
      features: ["До 3 сотрудников", "1 городской номер", "Базовая маршрутизация", "Статистика вызовов"],
      popular: false,
    },
    {
      name: "Бизнес",
      price: "2 490 ₽",
      period: "в месяц",
      features: [
        "До 15 сотрудников",
        "Голосовое меню (IVR)",
        "Запись разговоров",
        "Распределение вызовов",
        "Интеграция с CRM-системами",
      ],
      popular: true,
    },
    {
      name: "Корпоративный",
      price: "4 900 ₽",
      period: "в месяц",
      features: [
        "Неограниченное количество сотрудников",
        "SIP / SIM / 8-800",
        "Программный интерфейс (API)",
        "Расширенные интеграции",
      ],
      popular: false,
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-muted/50 to-background py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              Облачная телефония
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
              Виртуальная АТС для современного бизнеса
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl text-pretty">
              Профессиональная облачная телефония с полным набором функций контакт-центра. Запуск за 1 день, оплата по
              факту использования. Интеграция с любыми CRM и бизнес-системами.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/contacts#request-form">
                  Попробовать бесплатно
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/vats#pricing">Посмотреть тарифы</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-b border-border py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Основные возможности</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Все что нужно для эффективной телефонии в одном решении
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className={feature.link ? "hover:shadow-lg transition-shadow" : ""}>
                <CardContent className="p-6">
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <feature.icon className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <h3 className="mb-2 font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                  {feature.link && (
                    <Link
                      href={feature.link}
                      className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Подробнее
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Business Success Benefits */}
      <section className="border-b border-border bg-gradient-to-b from-background to-muted/30 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Успешный бизнес с Виртуальной АТС</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Как наша платформа помогает развивать ваш бизнес
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {successBenefits.map((benefit, index) => (
              <Card key={index}>
                <CardContent className="flex flex-col items-start gap-3 p-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <benefit.icon className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <h3 className="font-semibold text-lg">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Ecosystem */}
      <section className="border-b border-border py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Интеграции и экосистема</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Более 1000 интеграций с CRM, онлайн-сервисами, коллтрекингом и аналитикой
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="flex flex-col items-center gap-3 p-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <Database className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <h3 className="font-semibold text-center">CRM-системы</h3>
                  <p className="text-sm text-muted-foreground text-center">Bitrix24, amoCRM и другие популярные CRM</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex flex-col items-center gap-3 p-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <BarChart3 className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <h3 className="font-semibold text-center">Коллтрекинг</h3>
                  <p className="text-sm text-muted-foreground text-center">Сервисы отслеживания и аналитики звонков</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex flex-col items-center gap-3 p-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <TrendingUp className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <h3 className="font-semibold text-center">Маркетинг</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Платформы аналитики и виджеты обратного звонка
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex flex-col items-center gap-3 p-6">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <Cloud className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <h3 className="font-semibold text-center">Облачные сервисы</h3>
                  <p className="text-sm text-muted-foreground text-center">Платёжные системы и бизнес-приложения</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-b border-border bg-muted/30 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Решения для любого бизнеса</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Наша виртуальная АТС адаптируется под задачи вашей компании
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {useCases.map((useCase, index) => (
              <Card key={index}>
                <CardHeader>
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"
                    style={{ background: "rgba(190, 18, 18, 0.1)" }}
                  >
                    <useCase.icon className="h-6 w-6 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                  </div>
                  <CardTitle className="text-xl">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{useCase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Преимущества нашей ВАТС</h2>
            <p className="mb-12 text-lg text-muted-foreground">Почему выбирают нас</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-left"
                >
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section id="pricing" className="border-b border-border py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Тарифы Виртуальной АТС</h2>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Выберите оптимальный тариф для вашего бизнеса
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {pricing.map((plan, index) => (
                <Card
                  key={index}
                  className={plan.popular ? "border-primary shadow-lg relative" : "relative"}
                  style={plan.popular ? { borderColor: "rgb(190, 18, 18)" } : undefined}
                >
                  <CardHeader>
                    {plan.popular && (
                      <Badge
                        className="mb-2 w-fit"
                        style={{ background: "rgb(190, 18, 18)", color: "rgb(255, 255, 255)" }}
                      >
                        Популярный
                      </Badge>
                    )}
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground"> {plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm font-medium text-muted-foreground">Включено:</p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-5 w-5 shrink-0 text-primary" style={{ color: "rgb(190, 18, 18)" }} />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                      <Link href="/contacts#request-form">Оставить заявку</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button variant="outline" asChild>
                <Link href="/pricing">
                  Все тарифы и стоимость услуг
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-b border-border bg-muted/30 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Подключение Виртуальной АТС через сайты партнеров</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Ознакомиться с тарифами и подключить Виртуальную АТС от ФТС вы можете на сайтах наших партнёров
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Алло Инкогнито</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Полный спектр тарифов и услуг виртуальной АТС, огромный выбор номеров всей России и специальное
                    предложение: номер 8-800 с безлимитными звонками!
                  </p>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="https://www.alloincognito.ru/goodnumbers">Подробнее</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">СанСим</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Наша самая продвинутая Виртуальная АТС с интеграциями, выгодные тарифы, звонки в Личном кабинете,
                    легкое онлайн-подключение через Госуслуги!
                  </p>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="https://www.sunsim.ru/virtual-ats">Подробнее</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing 
      <section id="pricing2" className="border-b border-border bg-muted/30 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Тарифы</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Выберите оптимальный план для вашего бизнеса
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {pricing.map((plan, index) => (
              <Card key={index} className={plan.popular ? "border-primary shadow-lg" : ""}>
                <CardHeader>
                  {plan.popular && (
                    <Badge className="mb-2 w-fit" variant="default">
                      Популярный
                    </Badge>
                  )}
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground"> {plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 shrink-0 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={plan.popular ? "default" : "outline"} asChild>
                    <Link href="/contacts#request-form">Оставить заявку</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Legal Information */}
      <section className="border-b border-border bg-muted/30 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <h2 className="mb-3 text-2xl font-bold md:text-3xl text-balance">
                Правообладатель и статус программного продукта
              </h2>
              <div
                className="mx-auto h-1 w-20 bg-primary"
                style={{ background: "rgb(190, 18, 18)" }}
              ></div>
            </div>
            <Card>
              <CardContent className="p-6 md:p-8 space-y-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Программа для ЭВМ «Виртуальная АТС» разработана ООО «ФТС» (Общество с ограниченной ответственностью
                  «Фьюче Текнолоджи Солюшинс»).
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Исключительные права на программу принадлежат ООО «ФТС».
                </p>
                <div
                  className="rounded-lg bg-muted/50 p-4"
                  style={{ borderLeft: "3px solid rgb(190, 18, 18)" }}
                >
                  <p className="text-sm leading-relaxed">
                    Программа включена в Единый реестр российских программ для электронных вычислительных машин и баз
                    данных:{" "}
                    <span className="font-semibold">реестровая запись № 8839 от 21.01.2021</span>.
                  </p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Предоставление прав использования осуществляется на основании лицензионного договора путём
                  предоставления удалённого доступа через сеть Интернет.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild>
                    <Link href="/disclosure">Раскрытие информации</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/docs">Документы</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/pricing">Смотреть тарифы</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl text-balance">Начните работу с ВАТС сегодня</h2>
            <p className="mb-8 text-lg opacity-90 text-pretty">
              Получите 14 дней бесплатного тестирования со всеми функциями. Техподдержка поможет с настройкой.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contacts#request-form">Попробовать бесплатно</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground/20 hover:bg-primary-foreground/10 bg-transparent"
              >
                <Link href="/cases">Кейсы внедрений</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
