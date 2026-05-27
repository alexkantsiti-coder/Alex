import Link from 'next/link';
import { ArrowRight, Truck, Shield, FileCheck, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

const categories = [
  {
    name: 'Насосное оборудование',
    slug: '/catalog/pumps',
    icon: '🔧',
    description: 'Центробежные, поршневые, винтовые насосы',
  },
  {
    name: 'Компрессоры',
    slug: '/catalog/compressors',
    icon: '⚙️',
    description: 'Винтовые, поршневые, центробежные компрессоры',
  },
  {
    name: 'Арматура трубопроводная',
    slug: '/catalog/valves',
    icon: '🔩',
    description: 'Задвижки, клапаны, краны промышленные',
  },
  {
    name: 'УЗК оборудование',
    slug: '/catalog/uzk',
    icon: '📊',
    description: 'Ультразвуковой контроль и дефектоскопия',
  },
  {
    name: 'Криогенное оборудование',
    slug: '/catalog/cryogenic',
    icon: '❄️',
    description: 'Резервуары, испарители, системы хранения',
  },
  {
    name: 'Теплообменное оборудование',
    slug: '/catalog/heat-exchangers',
    icon: '🔥',
    description: 'Теплообменники, радиаторы, охладители',
  },
];

const advantages = [
  {
    icon: Truck,
    title: 'Доставка по РФ и ЕАЭС',
    description: 'Логистика до объекта. Таможенное оформление.',
  },
  {
    icon: Shield,
    title: 'Гарантия производителя',
    description: 'Официальная гарантия на всё оборудование.',
  },
  {
    icon: FileCheck,
    title: 'Полный пакет документов',
    description: 'Сертификаты, паспорта, руководства.',
  },
  {
    icon: Headphones,
    title: 'Техническая поддержка',
    description: 'Консультации инженеров на всех этапах.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A2E5A] to-[#1E4784] text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Поставка промышленного оборудования для нефтегаза и промышленности РФ/ЕАЭС
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Официальный дистрибьютор. Доставка. Таможенное оформление. Гарантия
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white">
                  Каталог оборудования
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contacts">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#0A2E5A]">
                  Запросить КП
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Что мы поставляем</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Широкий ассортимент промышленного оборудования от ведущих производителей
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href={category.slug}>
                <Card hoverable className="h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{category.icon}</div>
                    <h3 className="text-lg font-semibold mb-2">{category.name}</h3>
                    <p className="text-gray-600 text-sm">{category.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/catalog">
              <Button variant="outline" size="lg">
                Смотреть весь каталог
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Почему выбирают СМТ-ГРУПП</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Работаем с крупнейшими предприятиями нефтегазовой, химической и металлургической отраслей
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-16 h-16 bg-[#0A2E5A] rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-[#0A2E5A] text-white">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold mb-4">
                  Пригласите нас в вашу закупку
                </h2>
                <p className="text-gray-200 mb-8">
                  Подготовим коммерческое предложение за 24 часа. 
                  Участвуем в тендерах и закупках по 44-ФЗ и 223-ФЗ.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contacts/tender">
                    <Button size="lg" className="bg-[#F97316] hover:bg-[#EA580C] text-white">
                      Участвовать в тендере
                    </Button>
                  </Link>
                  <Link href="/catalog">
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#0A2E5A]">
                      Скачать каталог
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
