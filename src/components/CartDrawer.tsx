import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BAKERY_INFO, BRANCHES, CartItem } from '../data/bakeryData';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [branch, setBranch] = useState(BRANCHES[0].address);
  const [deliveryDate, setDeliveryDate] = useState('24 de Diciembre (Nochebuena)');
  const [dedication, setDedication] = useState('');

  if (!open) return null;

  const knownSubtotal = items.reduce(
    (sum, item) => sum + (item.numericPrice ? item.numericPrice * item.quantity : 0),
    0,
  );
  const hasConsultItems = items.some((i) => !i.numericPrice);

  const sendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const lines = items.map(
      (i) => `• ${i.quantity}x ${i.name} (${i.optionLabel}) — ${i.priceLabel}`,
    );
    const totalLine =
      knownSubtotal > 0
        ? `\nSubtotal estimado (ítems con precio fijo): $${knownSubtotal.toLocaleString('es-AR')}${
            hasConsultItems ? ' + ítems a confirmar' : ''
          }`
        : '';
    const dedLine = dedication.trim() ? `\nDedicatoria / Nota: ${dedication.trim()}` : '';

    const msg =
      `🎄 *Hola Pastelería Fina D. Guerreros!* Quiero reservar mi pedido navideño:\n\n` +
      `${lines.join('\n')}${totalLine}\n\n` +
      `👤 Nombre: ${customerName.trim() || 'Cliente'}\n` +
      `📍 Sucursal de retiro: ${branch}\n` +
      `📅 Fecha estimada: ${deliveryDate}${dedLine}`;

    const url = `https://wa.me/${BAKERY_INFO.whatsappRaw}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFFBF5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EADBC8] bg-[#5B0E1D] px-5 py-4 text-[#FCEAC2]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E5C158]" />
            <div>
              <h3 className="font-royal text-xl font-bold text-white">Tu Pedido Navideño</h3>
              <p className="text-[11px] text-[#F2D9B3]">
                Envío directo al WhatsApp ({BAKERY_INFO.whatsappDisplay})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="rounded-lg p-1.5 text-[#FCEAC2] transition hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#5B0E1D]/10 text-[#6E1223]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 font-royal text-2xl font-bold text-[#5B0E1D]">
                Tu mesa aún está vacía
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#6E5358]">
                Elegí una Mini Torta Navideña ($15.000), nuestra Tres Leches o una Torta Helada para armar tu pedido.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="rounded-2xl border border-[#EADBC8] bg-white p-3.5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#3D0B14]">{item.name}</p>
                      <p className="text-xs text-[#7D5E63]">
                        Tamaño: <strong>{item.optionLabel}</strong> • {item.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      aria-label={`Quitar ${item.name}`}
                      className="rounded-lg p-1 text-[#9E7C81] transition hover:bg-[#FCE8EC] hover:text-[#9E192D]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#E6D5C0] bg-[#FFFBF5] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#5B0E1D] hover:bg-[#F3E5D4]"
                        aria-label="Restar cantidad"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-5 text-center text-xs font-bold text-[#241114]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#5B0E1D] hover:bg-[#F3E5D4]"
                        aria-label="Sumar cantidad"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-xs font-bold text-[#6E1223]">
                      {item.numericPrice
                        ? `$${(item.numericPrice * item.quantity).toLocaleString('es-AR')}`
                        : item.priceLabel}
                    </span>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={onClear}
                className="text-xs font-semibold text-[#8A5A63] underline hover:text-[#5B0E1D]"
              >
                Vaciar pedido
              </button>

              <form onSubmit={sendWhatsAppOrder} className="space-y-3 border-t border-[#EADBC8] pt-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A0D18]">
                    Tu nombre
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej: Camila López"
                    className="w-full rounded-xl border border-[#E2D1BC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6E1223]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A0D18]">
                    Sucursal de retiro
                  </label>
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1BC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6E1223]"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.address}>
                        {b.name} — {b.address}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A0D18]">
                    Fecha para retirar
                  </label>
                  <select
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D1BC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6E1223]"
                  >
                    <option value="23 de Diciembre">23 de Diciembre</option>
                    <option value="24 de Diciembre (Nochebuena)">24 de Diciembre (Nochebuena)</option>
                    <option value="30 de Diciembre">30 de Diciembre</option>
                    <option value="31 de Diciembre (Año Nuevo)">31 de Diciembre (Año Nuevo)</option>
                    <option value="Otra fecha (coordinar)">Otra fecha (coordinar)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A0D18]">
                    Dedicatoria o aclaración (opcional)
                  </label>
                  <input
                    type="text"
                    value={dedication}
                    onChange={(e) => setDedication(e.target.value)}
                    placeholder="Ej: ¡Feliz Navidad Familia!"
                    className="w-full rounded-xl border border-[#E2D1BC] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#6E1223]"
                  />
                </div>

                {knownSubtotal > 0 && (
                  <div className="flex items-center justify-between rounded-xl bg-[#F9F0E2] px-3.5 py-2.5 text-xs font-bold text-[#4A0D18]">
                    <span>Subtotal ítems fijos:</span>
                    <span>
                      ${knownSubtotal.toLocaleString('es-AR')}
                      {hasConsultItems ? ' + a confirmar' : ''}
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1223] px-5 py-3.5 text-sm font-bold text-[#FCEAC2] shadow-lg transition hover:bg-[#8B172C]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5C158]" />
                  Confirmar Pedido por WhatsApp
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
