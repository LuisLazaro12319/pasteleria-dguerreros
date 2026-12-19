import React, { useEffect, useMemo, useState } from 'react';
import {
  Cake,
  Check,
  Clock,
  Crown,
  Gift,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { ChristmasSnow } from './components/ChristmasSnow';
import {
  BAKERY_INFO,
  BRANCHES,
  CartItem,
  CLIENT_QUOTES,
  PRODUCTS,
  ProductCategory,
} from './data/bakeryData';

function getDaysUntilChristmas() {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now > target) {
    target.setFullYear(target.getFullYear() + 1);
  }
  const diffMs = target.getTime() - now.getTime();
  const days = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diffMs / (1000 * 60 * 60)) % 24));
  return { days, hours };
}

function buildWaLink(text: string) {
  return `https://wa.me/${BAKERY_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
}

export default function App() {
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | ProductCategory>('Todas');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(getDaysUntilChristmas);

  // Cotizador rápido de eventos
  const [eventType, setEventType] = useState('Navidad / Fin de Año');
  const [eventGuests, setEventGuests] = useState('15 – 25 personas');
  const [eventFlavor, setEventFlavor] = useState('Tres Leches Clásica');
  const [eventNotes, setEventNotes] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getDaysUntilChristmas()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const categories: Array<'Todas' | ProductCategory> = [
    'Todas',
    'Navidad 2026',
    'Clásicos Peruanos',
    'Tortas de Fiesta',
  ];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Todas') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  const addToCart = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const optIndex = selectedOptions[productId] ?? 0;
    const opt = product.options[optIndex] ?? product.options[0];
    const key = `${product.id}::${opt.label}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          optionLabel: opt.label,
          priceLabel: opt.priceLabel,
          numericPrice: opt.numericPrice,
          quantity: 1,
        },
      ];
    });

    setJustAddedId(productId);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === productId ? null : curr));
    }, 1200);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleEventQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `🎂 *Hola Pastelería Fina D. Guerreros!* Quiero cotizar una torta personalizada:\n` +
      `• Ocasión: ${eventType}\n` +
      `• Cantidad de invitados: ${eventGuests}\n` +
      `• Sabor favorito: ${eventFlavor}` +
      (eventNotes.trim() ? `\n• Idea / Diseño: ${eventNotes.trim()}` : '');
    window.open(buildWaLink(msg), '_blank', 'noopener,noreferrer');
  };

  const base = import.meta.env.BASE_URL;

  return (
    <div className="relative min-h-screen bg-[#FFFBF5] text-[#241114]">
      <ChristmasSnow enabled={snowEnabled} />

      {/* Cinta festiva superior con cuenta regresiva */}
      <div className="relative z-40 bg-[#4A0B17] px-4 py-2 text-xs text-[#FCEAC2]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <Gift className="h-3.5 w-3.5 shrink-0 text-[#E5C158]" />
            <span>
              <strong>Especial Navidad:</strong> Faltan{' '}
              <span className="rounded bg-[#E5C158] px-1.5 py-0.5 font-bold text-[#3D0812]">
                {countdown.days}d {countdown.hours}h
              </span>{' '}
              para Navidad — Reservá tu Tres Leches o Mini Torta ($15.000)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={BAKERY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-[#F3D9B1] transition hover:text-white sm:inline-flex"
            >
              <Instagram className="h-3.5 w-3.5 text-[#E5C158]" />
              {BAKERY_INFO.instagramHandle}
            </a>
            <button
              type="button"
              onClick={() => setSnowEnabled((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full border border-[#E5C158]/40 bg-[#641020] px-2.5 py-0.5 text-[11px] font-semibold text-[#FCEAC2] transition hover:border-[#E5C158]"
            >
              <Snowflake className="h-3 w-3 text-[#E5C158]" />
              {snowEnabled ? 'Nieve: ON' : 'Nieve: OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* Header sticky */}
      <header className="sticky top-0 z-50 border-b border-[#EADBC8] bg-[#FFFBF5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#E5C158] bg-[#5B0E1D] text-[#E5C158] shadow-sm">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-royal text-xl leading-none font-bold text-[#5B0E1D] sm:text-2xl">
                D. Guerreros
              </span>
              <span className="block text-[10px] font-bold tracking-[0.14em] text-[#9A7125] uppercase">
                Pastelería Fina • Tres Leches
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#4A2229] md:flex">
            <a href="#catalogo" className="transition hover:text-[#9A1B31]">
              Carta Navideña
            </a>
            <a href="#regalo" className="transition hover:text-[#9A1B31]">
              Mini Torta $15.000
            </a>
            <a href="#eventos" className="transition hover:text-[#9A1B31]">
              Eventos a Medida
            </a>
            <a href="#sucursales" className="transition hover:text-[#9A1B31]">
              Sucursales
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#6E1223] px-3.5 py-2.5 text-xs font-bold text-[#FCEAC2] shadow-md transition hover:bg-[#8B172C] sm:px-5 sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4 text-[#E5C158]" />
              <span>Mi Pedido</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E5C158] px-1 text-[11px] font-extrabold text-[#3D0812]">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label={mobileNavOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5D4BE] text-[#5B0E1D] md:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-[#EADBC8] bg-[#FFFBF5] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold text-[#5B0E1D]">
              <a href="#catalogo" onClick={() => setMobileNavOpen(false)}>
                Carta Navideña
              </a>
              <a href="#regalo" onClick={() => setMobileNavOpen(false)}>
                Mini Torta Navideña ($15.000)
              </a>
              <a href="#eventos" onClick={() => setMobileNavOpen(false)}>
                Tortas para Eventos
              </a>
              <a href="#sucursales" onClick={() => setMobileNavOpen(false)}>
                Sucursales (Once y Bajo Flores)
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO NAVIDEÑO DE LUJO */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-b from-[#3A0712] via-[#5B0E1D] to-[#420914] pt-10 pb-20 text-white sm:pt-14 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E5C158]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#B91C1C]/25 blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E5C158]/40 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FCEAC2] backdrop-blur-xs">
              <Crown className="h-3.5 w-3.5 text-[#E5C158]" />
              <span>{BAKERY_INFO.slogan} • Perú &amp; Argentina</span>
              <span className="text-white/40">•</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-[#E5C158] text-[#E5C158]" />
                {BAKERY_INFO.rating} Google
              </span>
            </div>

            <h1 className="mt-5 font-royal text-5xl leading-[1.06] font-bold text-white sm:text-6xl">
              Navidad sin torta{' '}
              <span className="italic text-[#F3D581]">no es Navidad.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F3D8D0] sm:text-lg">
              En <strong>Pastelería Fina D. Guerreros</strong> fusionamos la tradición de las{' '}
              <strong>tortas peruanas y argentinas</strong>: nuestra icónica Tres Leches, Red Velvet
              navideña, Torta Helada bien fresca y Mini Tortas artesanales listas para regalar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 rounded-full bg-[#E5C158] px-7 py-3.5 text-sm font-extrabold text-[#3A0712] shadow-[0_14px_32px_-8px_rgba(229,193,88,0.65)] transition hover:-translate-y-0.5 hover:bg-[#F3D67B]"
              >
                <Cake className="h-4 w-4" />
                Ver Carta Navideña
              </a>
              <a
                href={buildWaLink(
                  '🎄 Hola Pastelería Fina D. Guerreros! Vi su web navideña y quiero consultar disponibilidad de tortas para las fiestas.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E5C158]/50 bg-white/8 px-6 py-3.5 text-sm font-bold text-[#FCEAC2] backdrop-blur-xs transition hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-[#E5C158]" />
                Pedir por WhatsApp
              </a>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:gap-4">
              <div>
                <p className="whitespace-nowrap font-royal text-2xl font-bold text-[#F3D581] sm:text-3xl">6.000+</p>
                <p className="text-xs text-[#E8C8C0]">Seguidores en IG</p>
              </div>
              <div>
                <p className="whitespace-nowrap font-royal text-2xl font-bold text-[#F3D581] sm:text-3xl">$15.000</p>
                <p className="text-xs text-[#E8C8C0]">Mini Torta Regalo</p>
              </div>
              <div>
                <p className="whitespace-nowrap font-royal text-2xl font-bold text-[#F3D581] sm:text-3xl">2 Locales</p>
                <p className="text-xs text-[#E8C8C0]">Once &amp; Bajo Flores</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2.2rem] border-2 border-[#E5C158]/45 bg-[#2A050C] p-2.5 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)]">
              <img
                src={`${base}images/hero-cakes.jpg`}
                alt="Mesa navideña de Pastelería Fina D. Guerreros con Tres Leches y Red Velvet"
                className="aspect-[4/3] w-full rounded-[1.7rem] object-cover"
              />
              <div className="animate-float-card absolute bottom-5 left-5 right-5 rounded-2xl border border-[#E5C158]/45 bg-[#2E060E]/92 p-4 backdrop-blur-md sm:right-auto sm:max-w-xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#E5C158]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Horneado fresco todos los días
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#F5DFD7]">
                  Retirá en <strong>La Rioja 92 (Once)</strong> o en{' '}
                  <strong>Av. Varela y Pasaje San Juan (Bajo Flores)</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER DESTACADO: MINI TORTA NAVIDEÑA $15.000 */}
      <section id="regalo" className="relative -mt-8 z-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#E5C158]/60 bg-white shadow-[0_24px_60px_-20px_rgba(91,14,29,0.22)]">
          <div className="grid items-center md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src={`${base}images/mini-torta.jpg`}
                alt="Mini Torta Navideña de chocolate y frutilla a $15.000"
                className="h-64 w-full object-cover md:h-full"
              />
            </div>
            <div className="p-6 sm:p-8 md:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#5B0E1D]/10 px-3 py-1 text-xs font-bold text-[#6E1223]">
                <Gift className="h-3.5 w-3.5 text-[#B4821E]" />
                El Regalo Navideño Estrella
              </div>
              <h2 className="mt-3 font-royal text-3xl font-bold text-[#4A0B17] sm:text-4xl">
                Mini Torta Navideña — <span className="text-[#9E192D]">$15.000</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C3D42]">
                ¿Buscás un detalle hermoso y riquísimo para llevar a la cena o regalar? Nuestra Mini
                Torta con baño drip de chocolate, frutilla fresca y toque festivo rinde{' '}
                <strong>4 porciones generosas</strong>.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart('mini-torta-navidad');
                    setCartOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6E1223] px-6 py-3 text-sm font-bold text-[#FCEAC2] shadow-md transition hover:bg-[#8B172C]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#E5C158]" />
                  Agregar a mi pedido ($15.000)
                </button>
                <span className="text-xs font-semibold text-[#7A5B60]">
                  ✓ Rinde 4 personas • Ideal para regalar
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO INTERACTIVO CON TAMAÑOS Y CARRITO */}
      <section id="catalogo" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.18em] text-[#A2741F] uppercase">
                Carta Especial Diciembre
              </span>
              <h2 className="mt-2 font-royal text-4xl font-bold text-[#4A0B17] sm:text-5xl">
                Nuestras Tortas Artesanales
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#66464C]">
                Elegí el tamaño (Pequeña, Mediana o Grande), agregá a tu pedido y envialo en un clic directo a nuestro WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-[#6E1223] text-[#FCEAC2] shadow-sm'
                      : 'border border-[#E5D4BE] bg-white text-[#5B2C34] hover:border-[#6E1223]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const activeOptIdx = selectedOptions[product.id] ?? 0;
              const activeOpt = product.options[activeOptIdx] ?? product.options[0];
              const wasJustAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#EADBC8] bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-xl"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#2E060E]">
                    <img
                      src={`${base}${product.image}`}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#4A0B17]/92 px-3 py-1 text-[11px] font-bold text-[#FCEAC2] shadow-sm backdrop-blur-xs">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute right-3 bottom-3 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-[#5B0E1D] shadow-sm">
                      {activeOpt.priceLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-[#A2741F] uppercase">
                        {product.category}
                      </span>
                      <h3 className="mt-1 font-royal text-2xl font-bold text-[#3D0812]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#66464C]">
                        {product.description}
                      </p>

                      {/* Selector de tamaños */}
                      <div className="mt-4">
                        <p className="mb-1.5 text-[11px] font-bold text-[#5B0E1D]">
                          Elegí el tamaño ({activeOpt.servings}):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {product.options.map((opt, idx) => (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() =>
                                setSelectedOptions((prev) => ({ ...prev, [product.id]: idx }))
                              }
                              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                                activeOptIdx === idx
                                  ? 'bg-[#6E1223] text-[#FCEAC2]'
                                  : 'border border-[#E5D4BE] bg-[#FFFBF5] text-[#5B2C34] hover:border-[#6E1223]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition ${
                        wasJustAdded
                          ? 'bg-[#166534] text-white'
                          : 'bg-[#FFF3DE] text-[#5B0E1D] hover:bg-[#6E1223] hover:text-[#FCEAC2]'
                      }`}
                    >
                      {wasJustAdded ? (
                        <>
                          <Check className="h-4 w-4" />
                          ¡Agregada a tu pedido!
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" />
                          Agregar al Pedido ({activeOpt.label})
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COTIZADOR DE TORTAS PERSONALIZADAS PARA EVENTOS */}
      <section
        id="eventos"
        className="border-y border-[#EADBC8] bg-gradient-to-br from-[#FBF2E4] to-[#FFFBF5] py-18"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6E1223]/10 px-3 py-1 text-xs font-bold text-[#6E1223]">
              <Heart className="h-3.5 w-3.5 text-[#9E192D]" />
              Tortas Personalizadas
            </span>
            <h2 className="mt-3 font-royal text-4xl font-bold text-[#4A0B17]">
              Casamientos, Bautismos, Cumpleaños y Fiestas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C3D42]">
              Diseñamos la torta exacta que imaginás, combinando rellenos artesanales peruanos y
              argentinos con decoración personalizada. Mandanos tu idea y te pasamos presupuesto por WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-[#5B0E1D]">
              {['Casamientos', 'Bautismos', 'Revelación de Género', 'Cumpleaños', 'Mesa Navideña'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E2C89F] bg-white px-3 py-1"
                  >
                    ✦ {tag}
                  </span>
                ),
              )}
            </div>
            <div className="mt-6">
              <a
                href={BAKERY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#6E1223] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#9E192D]"
              >
                <Instagram className="h-4 w-4" />
                Ver más trabajos en {BAKERY_INFO.instagramHandle} →
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleEventQuote}
              className="rounded-[2rem] border border-[#E6D4BC] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(91,14,29,0.2)] sm:p-8"
            >
              <h3 className="font-royal text-2xl font-bold text-[#4A0B17]">
                Cotizá tu torta a medida en 30 segundos
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#5B0E1D]">
                    Tipo de festejo
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1BC] bg-[#FFFBF5] px-3.5 py-3 text-sm outline-none focus:border-[#6E1223]"
                  >
                    <option>Navidad / Fin de Año</option>
                    <option>Cumpleaños</option>
                    <option>Casamiento</option>
                    <option>Bautismo / Comunión</option>
                    <option>Revelación de Género</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#5B0E1D]">
                    Cantidad estimada de personas
                  </label>
                  <select
                    value={eventGuests}
                    onChange={(e) => setEventGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1BC] bg-[#FFFBF5] px-3.5 py-3 text-sm outline-none focus:border-[#6E1223]"
                  >
                    <option>8 – 12 personas</option>
                    <option>15 – 25 personas</option>
                    <option>30 – 45 personas</option>
                    <option>50+ personas</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-bold text-[#5B0E1D]">
                  Sabor preferido
                </label>
                <select
                  value={eventFlavor}
                  onChange={(e) => setEventFlavor(e.target.value)}
                  className="w-full rounded-xl border border-[#E2D1BC] bg-[#FFFBF5] px-3.5 py-3 text-sm outline-none focus:border-[#6E1223]"
                >
                  <option>Tres Leches Clásica</option>
                  <option>Red Velvet</option>
                  <option>Torta Helada Peruana</option>
                  <option>Selva Negra</option>
                  <option>Chocolate Peruano / Dulce de Leche</option>
                </select>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-bold text-[#5B0E1D]">
                  Contanos tu idea, colores o temática (opcional)
                </label>
                <textarea
                  rows={2}
                  value={eventNotes}
                  onChange={(e) => setEventNotes(e.target.value)}
                  placeholder="Ej: Temática navideña dorada y blanca con dedicatoria..."
                  className="w-full rounded-xl border border-[#E2D1BC] bg-[#FFFBF5] px-3.5 py-2.5 text-sm outline-none focus:border-[#6E1223]"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1223] px-6 py-3.5 text-sm font-bold text-[#FCEAC2] shadow-lg transition hover:bg-[#8B172C]"
              >
                <MessageCircle className="h-4 w-4 text-[#E5C158]" />
                Pedir Presupuesto por WhatsApp ({BAKERY_INFO.whatsappDisplay})
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* OPINIONES DE CLIENTES */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5C158] text-[#D4AF37]" />
              ))}
            </div>
            <h2 className="mt-2 font-royal text-4xl font-bold text-[#4A0B17]">
              El sabor que eligen las familias de Buenos Aires
            </h2>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {CLIENT_QUOTES.map((q, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-[#EADBC8] bg-white p-6 shadow-xs"
              >
                <p className="text-sm leading-relaxed text-[#4C2C32]">“{q.quote}”</p>
                <div className="mt-5 flex items-center justify-between border-t border-[#F4EAE0] pt-3 text-xs">
                  <div>
                    <p className="font-bold text-[#4A0B17]">{q.name}</p>
                    <p className="text-[#88666C]">{q.branch}</p>
                  </div>
                  <span className="rounded-full bg-[#FFF3DE] px-2.5 py-1 font-bold text-[#6E1223]">
                    {q.item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCURSALES Y MAPA */}
      <section id="sucursales" className="border-t border-[#EADBC8] bg-[#F8F0E3] py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.18em] text-[#A2741F] uppercase">
              Dónde encontrarnos
            </span>
            <h2 className="mt-2 font-royal text-4xl font-bold text-[#4A0B17]">
              Nuestras 2 Sucursales en CABA
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              {BRANCHES.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-3xl border border-[#E5D4BE] bg-white p-6 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-[#A2741F] uppercase">
                        {branch.neighborhood}
                      </span>
                      <h3 className="mt-1 font-royal text-2xl font-bold text-[#4A0B17]">
                        {branch.name}
                      </h3>
                    </div>
                    <MapPin className="h-5 w-5 shrink-0 text-[#9E192D]" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#3D0812]">{branch.address}</p>
                  <p className="mt-1 text-xs text-[#66464C]">{branch.note}</p>

                  <div className="mt-4 space-y-1 border-t border-[#F4EAE0] pt-3 text-xs text-[#4C2C32]">
                    <p className="flex items-center gap-1.5 font-medium">
                      <Clock className="h-3.5 w-3.5 text-[#A2741F]" />
                      {branch.hoursWeek}
                    </p>
                    <p className="pl-5 text-[#7A5B60]">{branch.hoursSunday}</p>
                  </div>

                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#6E1223] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#9E192D]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Abrir en Google Maps
                  </a>
                </div>
              ))}
            </div>

            <div className="relative z-0 flex flex-col overflow-hidden rounded-3xl border border-[#E5D4BE] bg-white shadow-xs lg:col-span-6">
              <iframe
                title="Mapa Pastelería Fina D. Guerreros Once"
                src="https://www.google.com/maps?q=La+Rioja+92,+Balvanera,+Buenos+Aires,+Argentina&output=embed"
                className="min-h-[380px] w-full flex-1 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (con margen inferior amplio para que nunca choque con el botón flotante) */}
      <footer className="bg-[#360610] pt-10 pb-24 text-sm text-[#E9CFC7] sm:pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 sm:pr-56">
          <div>
            <p className="flex items-center gap-2 font-royal text-2xl font-bold text-[#FCEAC2]">
              <Crown className="h-5 w-5 text-[#E5C158]" />
              {BAKERY_INFO.brand}
            </p>
            <p className="mt-1 text-xs text-[#D4B2AA]">
              La Rioja 92 (Once) • Av. Varela y Pasaje San Juan (Bajo Flores) • WhatsApp:{' '}
              {BAKERY_INFO.whatsappDisplay}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#D4B2AA]">
            <a
              href={BAKERY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#FCEAC2] hover:text-[#E5C158]"
            >
              <Instagram className="h-4 w-4" />
              {BAKERY_INFO.instagramHandle}
            </a>
            <span>• © {new Date().getFullYear()} D. Guerreros</span>
          </div>
        </div>
      </footer>

      {/* Botón flotante WhatsApp */}
      <a
        href={buildWaLink(
          '🎄 Hola Pastelería Fina D. Guerreros! Vi su página web navideña y quiero hacer un pedido.',
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hacer pedido por WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#128C7E] px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(18,140,126,0.75)] transition hover:scale-105 hover:bg-[#0E7468]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Pedidos WhatsApp</span>
      </a>

      {/* Carrito deslizable */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClear={() => setCart([])}
      />
    </div>
  );
}
