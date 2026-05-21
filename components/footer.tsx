import Link from "next/link"
import { Mail, Phone, MapPin, FileCheck } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 site-footer">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image src="/images/logo-fts.jpg" alt="ФТС Logo" width={40} height={40} className="h-10 w-10" />
              <span className="font-semibold">ООО «ФТС»</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Корпоративные информационные системы для телеком-операторов и бизнеса с 2005 года
            </p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p className="font-medium text-foreground">ООО «ФТС»</p>
              <p>Общество с ограниченной ответственностью «Фьюче Текнолоджи Солюшинс»</p>
              <p>ИНН: 7715563903</p>
              <p>ОКВЭД: 62.01</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Навигация</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors">
                  Услуги
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-muted-foreground hover:text-foreground transition-colors">
                  Решения
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-muted-foreground hover:text-foreground transition-colors">
                  Кейсы
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  О компании
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Продукты</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/vats" className="text-muted-foreground hover:text-foreground transition-colors">
                  Виртуальная АТС
                </Link>
              </li>
              <li>
                <Link href="/ai" className="text-muted-foreground hover:text-foreground transition-colors">
                  Решения на основе искусственного интеллекта (AI)
                </Link>
              </li>
              <li>
                <Link href="/billing-mvno" className="text-muted-foreground hover:text-foreground transition-colors">
                  Биллинг и MVNO
                </Link>
              </li>
              <li>
                <Link href="/integration" className="text-muted-foreground hover:text-foreground transition-colors">
                  Интеграции
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground">
                  127018, г. Москва, вн.тер.г. муниципальный округ Марьина Роща, пр-д 3-й Марьиной Рощи, д. 40, стр. 1,
                  этаж 2, помещ. II, ком. 1, кабинет 3
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <a href="tel:88001010350" className="text-muted-foreground hover:text-foreground transition-colors">
                  8 800 10 10 350
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <a href="tel:+74951010350" className="text-muted-foreground hover:text-foreground transition-colors">
                  +7 495 10 10 350
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <a href="tel:+74953080455" className="text-muted-foreground hover:text-foreground transition-colors">
                  +7 495 308 04 55
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <a
                  href="mailto:sales@fts24.ru"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  sales@fts24.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclosure Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <FileCheck className="h-5 w-5 text-muted-foreground" />
              <h3 className="font-semibold">Раскрытие информации</h3>
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/docs#activities" className="text-muted-foreground hover:text-foreground transition-colors">
                  Раскрытие информации в соответствии с требованиями к российским разработчикам программного обеспечения
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Тарифы и стоимость
                </Link>
              </li>
              <li>
                <Link href="/docs#documents" className="text-muted-foreground hover:text-foreground transition-colors">
                  Документы
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Cookie Notice */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="rounded-lg bg-muted/50 p-4 text-xs text-muted-foreground leading-relaxed">
            <p className="mb-2">
              Сайт обрабатывает файлы Cookies и другие пользовательские данные в соответствии с{" "}
              <a
                href="https://fts24.ru/files/docs/personal-politics.docx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Политикой в отношении обработки персональных данных
              </a>
              .
            </p>
            <p className="mb-2">
              Если вы не хотите, чтобы мы собирали ваши данные с помощью cookie-файлов, вы можете отключить их сбор в
              настройках своего браузера. Это может повлиять на работу некоторых функций сайта.
            </p>
            <p>Если вы не хотите, чтобы ваши данные обрабатывались, покиньте сайт.</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} ООО «ФТС». Все права защищены.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/docs" className="text-muted-foreground hover:text-foreground transition-colors">
                Официальные сведения
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
