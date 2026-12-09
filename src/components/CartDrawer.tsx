import React, { useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { calculateCartSummary, formatCurrency } from '../../shared/catalog';
import type { CartItem, FulfillmentMethod, OrderRecord, StoreItem } from '../../shared/types';

interface CartDrawerProps {
  open: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onOrderSuccess: (order: OrderRecord, updatedInventory: StoreItem[]) => void;
}

export function CartDrawer({
  open,
  cartItems,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderSuccess,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const summary = calculateCartSummary(cartItems, fulfillment);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          fulfillment,
          address,
          items: cartItems.map((entry) => ({
            id: entry.item.id,
            quantity: entry.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not place your reservation.');
        return;
      }
      setConfirmedOrder(data.order);
      onOrderSuccess(data.order, data.items);
      setCustomerName('');
      setCustomerEmail('');
      setCustomerPhone('');
      setAddress('');
    } catch {
      setErrorMsg('Network error while confirming your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="w-full max-w-[480px] h-full bg-[#0F1914] text-[#FAF6EE] flex flex-col shadow-2xl">
        <div className="px-6 py-5 bg-[#16241D] flex items-center justify-between">
          <div>
            <h3 className="font-display text-[28px] font-medium text-[#FAF6EE] leading-none">
              Shopping Bag
            </h3>
            <p className="mt-1.5 text-[12.5px] text-[#DFC082] tabular-nums">
              {summary.itemCount} {summary.itemCount === 1 ? 'curated item' : 'curated items'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-[#21342B] text-[#FAF6EE] hover:bg-[#2A4236] cursor-pointer transition-colors duration-150"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedOrder ? (
            <div className="p-6 rounded-[14px] bg-[#16241D] space-y-4">
              <p className="text-[13px] font-semibold text-[#DFC082]">
                Order Confirmed — Receipt #{confirmedOrder.orderNumber}
              </p>
              <h4 className="font-display text-[30px] font-medium text-[#FAF6EE] leading-tight">
                Thank you, {confirmedOrder.customerName}
              </h4>
              <p className="text-[14px] text-[#C4CEC6] leading-relaxed">
                Your treasures have been reserved. We sent a detailed confirmation to{' '}
                <strong className="text-white">{confirmedOrder.customerEmail}</strong> for{' '}
                <strong className="text-white">{confirmedOrder.address}</strong>.
              </p>

              <div className="pt-3 space-y-2 text-[13.5px] tabular-nums">
                {confirmedOrder.items.map((line) => (
                  <div key={line.id} className="flex justify-between gap-3">
                    <span className="text-[#C4CEC6]">
                      {line.quantity} × {line.name}
                    </span>
                    <span className="font-medium text-[#FAF6EE]">
                      {formatCurrency(line.unitPrice * line.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2.5 flex justify-between font-semibold text-[#FAF6EE]">
                  <span>Total Paid / Reserved</span>
                  <span>{formatCurrency(confirmedOrder.summary.total)}</span>
                </div>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="p-8 rounded-[14px] bg-[#16241D] text-center">
              <p className="font-display text-[26px] font-medium text-[#FAF6EE]">Your bag is empty</p>
              <p className="mt-2 text-[14px] text-[#A6B5AB]">
                Explore our Online Store to reserve antique porcelain, furniture, and brass lighting.
              </p>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {cartItems.map(({ item, quantity }) => (
                  <li key={item.id} className="p-4 rounded-[12px] bg-[#16241D] flex gap-4">
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover shrink-0 bg-[#21342B]"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-[20px] font-medium text-[#FAF6EE] leading-snug">
                        {item.name}
                      </h4>
                      <p className="text-[13px] text-[#DFC082] tabular-nums mt-0.5">
                        {formatCurrency(item.price)} each
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-lg bg-[#0F1914] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-8 rounded-md inline-flex items-center justify-center text-[#C4CEC6] hover:bg-[#1E3127] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-[13px] font-medium text-[#FAF6EE] tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            disabled={quantity >= item.inStock}
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-8 rounded-md inline-flex items-center justify-center text-[#C4CEC6] hover:bg-[#1E3127] disabled:opacity-40 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name} from bag`}
                          className="p-2 text-[#9AA89E] hover:text-[#F5B5B5] cursor-pointer transition-colors duration-150"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <p className="text-[13px] font-medium text-[#E5EAE5]">
                  Fulfillment Option (Springfield Metro)
                </p>
                <div className="grid grid-cols-2 gap-1.5 rounded-[10px] bg-[#16241D] p-1">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`py-2.5 px-3 text-[12.5px] font-semibold rounded-lg cursor-pointer transition-colors duration-150 ${
                      fulfillment === 'pickup'
                        ? 'bg-[#DFC082] text-[#0F1914]'
                        : 'text-[#C4CEC6] hover:text-[#FAF6EE]'
                    }`}
                  >
                    Showroom Pickup (Free)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`py-2.5 px-3 text-[12.5px] font-semibold rounded-lg cursor-pointer transition-colors duration-150 ${
                      fulfillment === 'delivery'
                        ? 'bg-[#DFC082] text-[#0F1914]'
                        : 'text-[#C4CEC6] hover:text-[#FAF6EE]'
                    }`}
                  >
                    Local Delivery ($45 / Free $450+)
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-[12px] bg-[#16241D] space-y-2 text-[13.5px] tabular-nums">
                <div className="flex justify-between text-[#C4CEC6]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(summary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#C4CEC6]">
                  <span>White-Glove Delivery</span>
                  <span>
                    {summary.deliveryFee === 0 ? 'Complimentary' : formatCurrency(summary.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-[#C4CEC6]">
                  <span>MO Sales Tax (8.1%)</span>
                  <span>{formatCurrency(summary.tax)}</span>
                </div>
                <div className="pt-2 flex justify-between text-[15.5px] font-semibold text-[#FAF6EE]">
                  <span>Total</span>
                  <span>{formatCurrency(summary.total)}</span>
                </div>
              </div>

              <form onSubmit={handleCheckout} className="space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg text-[13px] text-[#F5B5B5] bg-[#3A1E1E]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-[12.5px] font-medium text-[#E5EAE5] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Eleanor Brooks"
                    className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#16241D] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-[12.5px] font-medium text-[#E5EAE5] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="eleanor@example.com"
                      className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#16241D] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-[12.5px] font-medium text-[#E5EAE5] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(417) 555-0148"
                      className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#16241D] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    />
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-[12.5px] font-medium text-[#E5EAE5] mb-1.5"
                    >
                      Springfield Street Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="1420 E Cherry St, Springfield, MO"
                      className="w-full px-4 py-3 rounded-lg text-[14px] text-[#FAF6EE] placeholder-[#7C8B81] bg-[#16241D] focus:outline-none focus:ring-2 focus:ring-[#DFC082]/45"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] disabled:opacity-60 rounded-lg cursor-pointer transition-colors duration-150"
                >
                  {submitting
                    ? 'Completing Order...'
                    : `Complete Reservation — ${formatCurrency(summary.total)}`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
