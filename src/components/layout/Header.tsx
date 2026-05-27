'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { Language } from '@/types';

const navigation = [
  { name: 'Каталог', href: '/catalog' },
  { name: 'Отраслевые решения', href: '/industries' },
  { name: 'Документы', href: '/documents' },
  { name: 'Контакты', href: '/contacts' },
];

const languages: { code: Language; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'kz', label: 'KZ' },
  { code: 'en', label: 'EN' },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<Language>('ru');

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-[1100]">
      {/* Top bar */}
      <div className="bg-[#0A2E5A] text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <a href="tel:+74951234567" className="flex items-center gap-1 hover:text-gray-200">
                <Phone className="h-3.5 w-3.5" />
                <span>+7 (495) 123-45-67</span>
              </a>
              <span className="hidden sm:inline text-gray-400">|</span>
              <span className="hidden sm:inline">Поставка промышленного оборудования по РФ и ЕАЭС</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-gray-400" />
              <select
                value={currentLang}
                onChange={(e) => setCurrentLang(e.target.value as Language)}
                className="bg-transparent border-none text-sm focus:ring-0 cursor-pointer"
                aria-label="Выбор языка"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0A2E5A] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">С</span>
              </div>
              <div>
                <div className="font-bold text-[#0A2E5A] text-lg leading-tight">СМТ-ГРУПП</div>
                <div className="text-xs text-gray-500">Промышленное оборудование</div>
              </div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-base font-medium transition-colors',
                  pathname === item.href
                    ? 'text-[#0A2E5A]'
                    : 'text-gray-600 hover:text-[#0A2E5A]'
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" size="sm">
              Запросить КП
            </Button>
            <Button size="sm">Каталог оборудования</Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-600 hover:text-[#0A2E5A]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Меню"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'block px-3 py-2 rounded-md text-base font-medium',
                  pathname === item.href
                    ? 'bg-gray-100 text-[#0A2E5A]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#0A2E5A]'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <Button variant="outline" fullWidth>
                Запросить КП
              </Button>
              <Button fullWidth>Каталог оборудования</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
