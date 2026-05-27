import Link from 'next/link';

const footerLinks = {
  catalog: [
    { name: 'Насосное оборудование', href: '/catalog/pumps' },
    { name: 'Компрессоры', href: '/catalog/compressors' },
    { name: 'Арматура трубопроводная', href: '/catalog/valves' },
    { name: 'УЗК оборудование', href: '/catalog/uzk' },
    { name: 'Криогенное оборудование', href: '/catalog/cryogenic' },
    { name: 'Теплообменное оборудование', href: '/catalog/heat-exchangers' },
  ],
  industries: [
    { name: 'Нефтегазовая отрасль', href: '/industries/oil-gas' },
    { name: 'Химическая промышленность', href: '/industries/chemical' },
    { name: 'Металлургия', href: '/industries/metallurgy' },
    { name: 'Энергетика', href: '/industries/energy' },
  ],
  documents: [
    { name: 'Каталоги продукции', href: '/documents/catalogs' },
    { name: 'Сертификаты', href: '/documents/certificates' },
    { name: 'Шаблоны документов', href: '/documents/templates' },
  ],
  company: [
    { name: 'О компании', href: '/about' },
    { name: 'Контакты', href: '/contacts' },
    { name: 'Реквизиты', href: '/requisites' },
    { name: 'Политика конфиденциальности', href: '/privacy' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0A2E5A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Company info */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#0A2E5A] font-bold text-xl">С</span>
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">СМТ-ГРУПП</div>
                <div className="text-xs text-gray-400">Промышленное оборудование</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Официальный дистрибьютор промышленного оборудования. Поставка по РФ и странам ЕАЭС.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+74951234567" className="block hover:text-gray-300">
                +7 (495) 123-45-67
              </a>
              <a href="mailto:info@smt-group.ru" className="block hover:text-gray-300">
                info@smt-group.ru
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h3 className="font-semibold mb-4">Каталог</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {footerLinks.catalog.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="font-semibold mb-4">Отрасли</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {footerLinks.industries.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Documents */}
          <div>
            <h3 className="font-semibold mb-4">Документы</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {footerLinks.documents.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Компания</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <div>
              © {new Date().getFullYear()} ООО «СМТ-ГРУПП». Все права защищены.
            </div>
            <div className="flex items-center gap-6">
              <span>ИНН 1234567890</span>
              <span>ОГРН 1234567890123</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
