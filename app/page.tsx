import ProductList from "@/components/product-list";
import { Perfume } from "@/types";

export default function Home() {

  const perfumes: Perfume[] = [
    {
      id: 1,
      brand: "Chanel",
      name: "Coco Mademoiselle",
      description: "Восточный аромат с сильным характером, но удивительно свежий. Искрящиеся ноты апельсина, чистое сердце из жасмина и розы.",
      price: 13500,
      volume: "50мл",
      imageUrl: "/placeholder.jpg" // у меня не вышло вставить фотки почему-то, извините(
    },
    {
      id: 2,
      brand: "Dior",
      name: "J'adore",
      description: "Легендарный цветочный букет. Иланг-иланг с Коморских островов, дамасская роза и жасмин самбак.",
      price: 14000,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 3,
      brand: "Yves Saint Laurent",
      name: "Black Opium",
      description: "Дерзкий и притягательный аромат с нотами черного кофе, белых цветов и сладкой ванили.",
      price: 12000,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 4,
      brand: "Lancôme",
      name: "La Vie Est Belle",
      description: "Универсальная декларация красоты жизни. В центре композиции - благородный ирис, окруженный цветами апельсина и жасмина.",
      price: 11500,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 5,
      brand: "Tom Ford",
      name: "Black Orchid",
      description: "Роскошный и чувственный аромат с насыщенными темными аккордами и соблазнительной композицией из черной орхидеи и специй.",
      price: 19500,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 6,
      brand: "Giorgio Armani",
      name: "Sì",
      description: "Шипровый аромат нового поколения. Нектар черной смородины, современный шипр и светлое мускусное дерево.",
      price: 13000,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 7,
      brand: "Mugler",
      name: "Alien",
      description: "Магический эликсир в флаконе-талисмане. Яркий жасмин самбак, кашмеранское дерево и белая амбра.",
      price: 12500,
      volume: "60мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 8,
      brand: "Carolina Herrera",
      name: "Good Girl",
      description: "Оружие соблазнения. Светлые ноты туберозы и жасмина контрастируют с темными нотами бобов тонка и какао.",
      price: 11000,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 9,
      brand: "Jo Malone",
      name: "Wood Sage & Sea Salt",
      description: "Свежий воздух, запах морской соли и минералов. Древесная землистость шалфея придает аромату естественную глубину.",
      price: 14500,
      volume: "100мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 10,
      brand: "Byredo",
      name: "Gypsy Water",
      description: "Ода цыганской культуре. Ноты свежей почвы, глубоких лесов и костров. Бергамот, лимон, перец и ягоды можжевельника.",
      price: 20500,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 11,
      brand: "Maison Francis Kurkdjian",
      name: "Baccarat Rouge 540",
      description: "Сияющий и сложный аромат. Жасмин, шафран, древесный янтарь и кедр сплетаются в уникальную поэзию чувств.",
      price: 32500,
      volume: "70мл",
      imageUrl: "/placeholder.jpg"
    },
    {
      id: 12,
      brand: "Gucci",
      name: "Bloom",
      description: "Пышный цветущий сад. Насыщенный аромат индийской туберозы, абсолюта жасмина и квисквалиса индийского.",
      price: 12800,
      volume: "50мл",
      imageUrl: "/placeholder.jpg"
    }
  ];

  return (
    <main className="min-h-screen p-8 md:p-12 lg:p-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Каталог парфюмерии
          </h1>
        </header>

        <ProductList products={perfumes} />
      </div>
    </main>
  );
}