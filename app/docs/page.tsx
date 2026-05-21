import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Award, Download, FolderOpen, ArrowRight, Info } from "lucide-react"

export const metadata: Metadata = {
  title: "Документы | ООО «ФТС»",
  description: "Документы, сертификаты, политики и инструкции ООО «ФТС».",
}

const PRIMARY = "rgb(190, 18, 18)"
const PRIMARY_BG = "rgba(190, 18, 18, 0.1)"

export default function DocsPage() {
  // Раздел 1: Документы ООО «ФТС»
  const companyDocuments = [
    {
      title: "Политика в отношении обработки персональных данных",
      description: "Сведения о реализуемых требованиях к защите персональных данных в ООО «ФТС»",
      url: "https://fts24.ru/files/docs/personal-politics.docx",
    },
    {
      title: "Согласие на обработку персональных данных",
      description: "Форма согласия субъекта персональных данных",
      url: "https://fts24.ru/files/docs/personal-politics.docx",
    },
    {
      title: "Лицензионное соглашение «Виртуальная АТС»",
      description: "Актуальная версия от 24.12.2020",
      url: "https://fts24.ru/files/docs/license-agreement-vatsfts-24122020.pdf",
    },
    {
      title: "Лицензионное соглашение «Виртуальная АТС»",
      description: "Версия от 31.03.2020",
      url: "https://fts24.ru/files/docs/license-agreement-vatsfts-31032020.pdf",
    },
    {
      title: "Лицензионное соглашение «Виртуальная АТС»",
      description: "Версия от 06.06.2019",
      url: "https://fts24.ru/files/docs/license-agreement-vatsfts-06062019.pdf",
    },
  ]

  // Раздел 2: Сертификаты
  const certificates = [
    {
      title: "Сертификат соответствия на АСР (Автоматизированную систему расчётов)",
      description: "Система сертификации в области связи",
      number: "ОС-6-СТ-0803",
      url: "https://fts24.ru/files/docs/certificate-billing.pdf",
    },
    {
      title: "Сертификат соответствия на ЦОВ (Центр обработки вызовов)",
      description: "Система сертификации в области связи",
      number: "ОС-6-Ц-0072",
      url: "https://fts24.ru/files/docs/certificate-cpc.pdf",
    },
  ]

  // Раздел 3: Другие документы
  const otherDocuments = [
    {
      title: "Сводная ведомость результатов проведения специальной оценки условий труда (2025)",
      description: "Система менеджмента качества",
      url: "https://fts24.ru/files/docs/sout-ooo-fts-2025.pdf",
    },
    {
      title: "Инструкция пользователя «Виртуальная АТС»",
      description: "Справочные материалы по работе с системой",
      url: "https://fts24.ru/files/docs/vats-user-manual.pdf",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-b from-muted/30 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
              Документы
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl text-pretty">
              Документы, сертификаты, политики и инструкции ООО «ФТС» — для скачивания и ознакомления.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Notice → /disclosure */}
          <div
            className="flex flex-col gap-4 rounded-lg border border-border bg-muted/30 p-5 md:flex-row md:items-center md:justify-between md:p-6"
            style={{ borderLeftWidth: "4px", borderLeftColor: PRIMARY }}
          >
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0" style={{ color: PRIMARY }} />
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                Информация, раскрываемая в соответствии с требованиями к российским разработчикам программного
                обеспечения, размещена в отдельном разделе.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <Link href="/disclosure">
                Перейти к раскрытию информации
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* РАЗДЕЛ 1. Документы ООО «ФТС» */}
          <section id="documents">
            <div className="mb-8 flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
                style={{ background: PRIMARY_BG }}
              >
                <FileText className="h-6 w-6" style={{ color: PRIMARY }} />
              </div>
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">Документы ООО «ФТС»</h2>
                <p className="mt-2 text-muted-foreground">
                  Политика обработки персональных данных, лицензионные соглашения
                </p>
                <div className="mt-3 h-1 w-20" style={{ background: PRIMARY }} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {companyDocuments.map((doc, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <Download className="h-5 w-5 shrink-0 mt-0.5" style={{ color: PRIMARY }} />
                      <div className="flex-1">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium hover:underline"
                        >
                          {doc.title}
                        </a>
                        <p className="mt-1 text-sm text-muted-foreground">{doc.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* РАЗДЕЛ 2. Сертификаты */}
          <section id="certificates">
            <div className="mb-8 flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
                style={{ background: PRIMARY_BG }}
              >
                <Award className="h-6 w-6" style={{ color: PRIMARY }} />
              </div>
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">Сертификаты</h2>
                <p className="mt-2 text-muted-foreground">Сертификаты соответствия на программные продукты</p>
                <div className="mt-3 h-1 w-20" style={{ background: PRIMARY }} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {certificates.map((cert, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Award className="h-6 w-6 shrink-0" style={{ color: PRIMARY }} />
                      <div className="flex-1">
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold hover:underline"
                        >
                          {cert.title}
                        </a>
                        <p className="mt-1 text-sm text-muted-foreground">{cert.description}</p>
                        <p className="mt-2 text-sm font-medium">Номер: {cert.number}</p>
                        <Button variant="outline" size="sm" className="mt-3" asChild>
                          <a href={cert.url} target="_blank" rel="noopener noreferrer">
                            <Download className="mr-2 h-4 w-4" />
                            Скачать PDF
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* РАЗДЕЛ 3. Другие документы */}
          <section id="other">
            <div className="mb-8 flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
                style={{ background: PRIMARY_BG }}
              >
                <FolderOpen className="h-6 w-6" style={{ color: PRIMARY }} />
              </div>
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">Другие документы</h2>
                <p className="mt-2 text-muted-foreground">Инструкции, справочные материалы и иные документы</p>
                <div className="mt-3 h-1 w-20" style={{ background: PRIMARY }} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {otherDocuments.map((doc, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <Download className="h-5 w-5 shrink-0 mt-0.5" style={{ color: PRIMARY }} />
                      <div className="flex-1">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium hover:underline"
                        >
                          {doc.title}
                        </a>
                        <p className="mt-1 text-sm text-muted-foreground">{doc.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
