import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  Printer,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CartItem, OrderReceipt } from '../types';
import { ProductVisual } from './ProductVisual';

interface CheckoutViewProps {
  items: CartItem[];
  onBackToStore: () => void;
  onOrderComplete: (receipt: OrderReceipt) => void;
  lastReceipt: OrderReceipt | null;
}

type DeliveryMethod = 'standard' | 'express';
type PaymentMethod = 'card' | 'eft' | 'cod';

export function CheckoutView({
  items,
  onBackToStore,
  onOrderComplete,
  lastReceipt,
}: CheckoutViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('South Africa');

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedReceipt, setConfirmedReceipt] = useState<OrderReceipt | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const standardCost = subtotal >= 250 || subtotal === 0 ? 0 : 18;
  const shippingCost = deliveryMethod === 'express' ? 35 : standardCost;
  const discount = appliedPromo === 'LEGACY10' ? Number((subtotal * 0.1).toFixed(2)) : 0;
  const taxableBase = Math.max(0, subtotal - discount);
  const tax = Number((taxableBase * 0.08).toFixed(2));
  const total = Number((taxableBase + shippingCost + tax).toFixed(2));

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) {
      setPromoError('Enter a promo code to apply.');
      return;
    }
    if (normalized === 'LEGACY10') {
      setAppliedPromo('LEGACY10');
      setPromoError(null);
    } else {
      setAppliedPromo(null);
      setPromoError('Code not recognized. Try LEGACY10 for 10% off.');
    }
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a reachable contact phone number.';
    }
    if (!address.trim()) nextErrors.address = 'Street delivery address is required.';
    if (!city.trim()) nextErrors.city = 'City is required.';
    if (!postalCode.trim()) nextErrors.postalCode = 'Postal code is required.';

    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\s/g, '');
      if (digits.length < 13) {
        nextErrors.cardNumber = 'Enter a valid card number.';
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        nextErrors.cardExpiry = 'Use MM/YY format.';
      }
      if (!/^\d{3,4}$/.test(cardCvc)) {
        nextErrors.cardCvc = 'Enter 3 or 4 digit CVC.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validateForm()) return;

    const orderNum = `SL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const deliveryLabel =
      deliveryMethod === 'express'
        ? 'Express Priority Air (1-2 Business Days)'
        : 'Standard Insured Courier (3-5 Business Days)';
    const paymentLabel =
      paymentMethod === 'card'
        ? `Encrypted Card ending in ${cardNumber.replace(/\s/g, '').slice(-4)}`
        : paymentMethod === 'eft'
          ? 'Instant Bank Transfer (EFT)'
          : 'Cash on Delivery (Verified Courier)';

    const receipt: OrderReceipt = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName: fullName.trim(),
      email: email.trim(),
      shippingAddress: `${address.trim()}, ${city.trim()}, ${postalCode.trim()}, ${country}`,
      deliveryLabel,
      paymentLabel,
      items: [...items],
      subtotal,
      shippingCost,
      discount,
      tax,
      total,
    };

    setConfirmedReceipt(receipt);
    onOrderComplete(receipt);
  };

  const activeReceipt = confirmedReceipt ?? (items.length === 0 ? lastReceipt : null);

  if (confirmedReceipt) {
    return (
      <section className="py-10 lg:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E2E5E9] rounded-lg p-6 sm:p-10">
            <div className="flex items-start gap-4 pb-6 border-b border-[#E2E5E9]">
              <CheckCircle2
                className="w-7 h-7 text-[#0E7C5B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-mono text-[#0E7C5B] font-medium">
                  Order Confirmed · Preparing Shipment
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111317] mt-1">
                  Order #{confirmedReceipt.orderNumber}
                </h1>
                <p className="text-sm text-[#4A505C] mt-1">
                  Confirmation receipt sent to <span className="font-medium text-[#111317]">{confirmedReceipt.email}</span> on{' '}
                  {confirmedReceipt.placedAt}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#E2E5E9] text-sm">
              <div>
                <h2 className="text-xs font-semibold text-[#5C6370] uppercase tracking-wider mb-1.5">
                  Shipping Destination
                </h2>
                <p className="font-medium text-[#111317]">{confirmedReceipt.customerName}</p>
                <p className="text-[#4A505C] mt-0.5">{confirmedReceipt.shippingAddress}</p>
                <p className="text-xs text-[#5C6370] mt-1.5">{confirmedReceipt.deliveryLabel}</p>
              </div>
              <div>
                <h2 className="text-xs font-semibold text-[#5C6370] uppercase tracking-wider mb-1.5">
                  Payment & Merchant
                </h2>
                <p className="font-medium text-[#111317]">{confirmedReceipt.paymentLabel}</p>
                <p className="text-xs text-[#5C6370] mt-1">
                  Merchant: SOPHISTICATED LEGACY PTY LTD
                </p>
              </div>
            </div>

            <div className="py-6 border-b border-[#E2E5E9] divide-y divide-[#ECEEF1]">
              {confirmedReceipt.items.map((item) => (
                <div
                  key={item.key}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#111317]">
                      {item.product.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#5C6370]">{item.variantLabel}</p>
                  </div>
                  <span className="font-mono font-medium text-[#111317] tabular-nums">
                    R
                    {(item.unitPrice * item.quantity).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              ))}
            </div>

            <div className="py-6 space-y-2 text-sm">
              <div className="flex justify-between text-[#4A505C]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  R{confirmedReceipt.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              {confirmedReceipt.discount > 0 && (
                <div className="flex justify-between text-[#0E7C5B]">
                  <span>Discount (LEGACY10)</span>
                  <span className="font-mono tabular-nums">
                    -R{confirmedReceipt.discount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#4A505C]">
                <span>Shipping</span>
                <span className="font-mono tabular-nums">
                  {confirmedReceipt.shippingCost === 0
                    ? 'Complimentary'
                    : `R${confirmedReceipt.shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[#4A505C]">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono tabular-nums">
                  R{confirmedReceipt.tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E2E5E9] font-semibold text-base text-[#111317]">
                <span>Total Paid</span>
                <span className="font-mono tabular-nums">
                  R{confirmedReceipt.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#111317] bg-[#F8F9FA] hover:bg-[#ECEEF1] border border-[#E2E5E9] rounded-md transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={onBackToStore}
                className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
              >
                <span>Continue Shopping</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="py-12 lg:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center bg-white border border-[#E2E5E9] rounded-lg p-10">
          <h1 className="font-display text-2xl font-bold text-[#111317]">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-[#5C6370] mt-2 mb-6">
            Add computers, phones, or cables to your bag before proceeding to secure checkout.
          </p>
          {activeReceipt && (
            <p className="text-xs font-mono text-[#0E7C5B] mb-6">
              Most recent order: #{activeReceipt.orderNumber} ({activeReceipt.placedAt})
            </p>
          )}
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Catalog</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation & Security Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C81] hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Catalog</span>
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111317]">
              Secure Checkout
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#E2E5E9] rounded-md text-xs text-[#4A505C] self-start sm:self-auto">
            <Lock className="w-4 h-4 text-[#0E7C5B] shrink-0" aria-hidden="true" />
            <span>256-Bit TLS Encrypted · SOPHISTICATED LEGACY PTY LTD</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Customer, Delivery & Payment Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Contact & Shipping */}
            <div className="bg-white border border-[#E2E5E9] rounded-lg p-6">
              <h2 className="font-display text-lg font-bold text-[#111317] mb-4">
                01. Contact & Shipping Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="chk-name" className="block text-xs font-semibold text-[#111317] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Thabo Khlongwane"
                    className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                      errors.fullName ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-email" className="block text-xs font-semibold text-[#111317] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="customer@domain.com"
                    className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                      errors.email ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#111317] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82 555 0194"
                    className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                      errors.phone ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="chk-address" className="block text-xs font-semibold text-[#111317] mb-1.5">
                    Street Address
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="42 Rivonia Boulevard, Suite 8"
                    className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                      errors.address ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.address}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="chk-city" className="block text-xs font-semibold text-[#111317] mb-1.5">
                    City
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Johannesburg"
                    className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                      errors.city ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.city && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-postal" className="block text-xs font-semibold text-[#111317] mb-1.5">
                      Postal Code
                    </label>
                    <input
                      id="chk-postal"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="2196"
                      className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                        errors.postalCode ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.postalCode}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-country" className="block text-xs font-semibold text-[#111317] mb-1.5">
                      Country
                    </label>
                    <select
                      id="chk-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full min-h-[42px] px-3 text-sm rounded-md border border-[#E2E5E9] bg-[#F8F9FA] focus:bg-white focus:border-[#0F4C81] focus:outline-none"
                    >
                      <option value="South Africa">South Africa</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Australia">Australia</option>
                      <option value="Germany">Germany</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Method */}
            <div className="bg-white border border-[#E2E5E9] rounded-lg p-6">
              <h2 className="font-display text-lg font-bold text-[#111317] mb-4">
                02. Insured Delivery Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('standard')}
                  className={`p-4 text-left rounded-md border transition-colors cursor-pointer ${
                    deliveryMethod === 'standard'
                      ? 'border-[#0F4C81] bg-[#F8F9FA]'
                      : 'border-[#E2E5E9] hover:border-[#B8C0CA]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111317]">Standard Courier</span>
                    <span className="font-mono text-xs font-medium text-[#111317] tabular-nums">
                      {standardCost === 0 ? 'Free' : `R${standardCost.toFixed(2)}`}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C6370] mt-1">
                    3–5 business days · Tracked & insured
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('express')}
                  className={`p-4 text-left rounded-md border transition-colors cursor-pointer ${
                    deliveryMethod === 'express'
                      ? 'border-[#0F4C81] bg-[#F8F9FA]'
                      : 'border-[#E2E5E9] hover:border-[#B8C0CA]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111317]">Express Air</span>
                    <span className="font-mono text-xs font-medium text-[#111317] tabular-nums">
                      R35.00
                    </span>
                  </div>
                  <p className="text-xs text-[#5C6370] mt-1">
                    1–2 business days · Signature required
                  </p>
                </button>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-white border border-[#E2E5E9] rounded-lg p-6">
              <h2 className="font-display text-lg font-bold text-[#111317] mb-4">
                03. Payment Verification
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center gap-2.5 p-3.5 min-h-[44px] rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#0F4C81] bg-[#F8F9FA] text-[#111317]'
                      : 'border-[#E2E5E9] text-[#4A505C] hover:border-[#B8C0CA]'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#0F4C81] shrink-0" aria-hidden="true" />
                  <span>Credit / Debit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('eft')}
                  className={`flex items-center gap-2.5 p-3.5 min-h-[44px] rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                    paymentMethod === 'eft'
                      ? 'border-[#0F4C81] bg-[#F8F9FA] text-[#111317]'
                      : 'border-[#E2E5E9] text-[#4A505C] hover:border-[#B8C0CA]'
                  }`}
                >
                  <Landmark className="w-4 h-4 text-[#0F4C81] shrink-0" aria-hidden="true" />
                  <span>Instant Bank EFT</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center gap-2.5 p-3.5 min-h-[44px] rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-[#0F4C81] bg-[#F8F9FA] text-[#111317]'
                      : 'border-[#E2E5E9] text-[#4A505C] hover:border-[#B8C0CA]'
                  }`}
                >
                  <Truck className="w-4 h-4 text-[#0F4C81] shrink-0" aria-hidden="true" />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#ECEEF1]">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-card-num" className="block text-xs font-semibold text-[#111317] mb-1.5">
                      Card Number
                    </label>
                    <input
                      id="chk-card-num"
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4532 8910 2345 6789"
                      className={`w-full min-h-[42px] px-3.5 font-mono text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                        errors.cardNumber ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.cardNumber}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-expiry" className="block text-xs font-semibold text-[#111317] mb-1.5">
                      Expiration (MM/YY)
                    </label>
                    <input
                      id="chk-expiry"
                      type="text"
                      inputMode="numeric"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                      placeholder="09/28"
                      className={`w-full min-h-[42px] px-3.5 font-mono text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                        errors.cardExpiry ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.cardExpiry && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.cardExpiry}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="chk-cvc" className="block text-xs font-semibold text-[#111317] mb-1.5">
                      Security Code (CVC)
                    </label>
                    <input
                      id="chk-cvc"
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="123"
                      className={`w-full min-h-[42px] px-3.5 font-mono text-sm rounded-md border bg-[#F8F9FA] focus:bg-white focus:outline-none ${
                        errors.cardCvc ? 'border-[#B91C1C]' : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.cardCvc && (
                      <p className="mt-1 text-xs text-[#B91C1C]">{errors.cardCvc}</p>
                    )}
                  </div>
                </div>
              )}

              {paymentMethod === 'eft' && (
                <div className="p-4 bg-[#F8F9FA] border border-[#E2E5E9] rounded-md text-xs text-[#4A505C] space-y-1">
                  <p className="font-semibold text-[#111317]">
                    SOPHISTICATED LEGACY PTY LTD — Clearing Account
                  </p>
                  <p>
                    Upon order placement, your invoice reference will be issued for immediate EFT
                    verification before dispatch.
                  </p>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-4 bg-[#F8F9FA] border border-[#E2E5E9] rounded-md text-xs text-[#4A505C] space-y-1">
                  <p className="font-semibold text-[#111317]">
                    Verified Courier Cash or Mobile Tap on Delivery
                  </p>
                  <p>
                    Pay the exact total of{' '}
                    <span className="font-mono font-semibold text-[#111317]">
                      R{total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>{' '}
                    upon inspection at your delivery address.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-[#E2E5E9] rounded-lg p-6 lg:sticky lg:top-24">
            <h2 className="font-display text-lg font-bold text-[#111317] mb-4">
              Order Summary
            </h2>

            <div className="divide-y divide-[#ECEEF1] max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="py-3 flex items-center gap-3">
                  <div className="w-14 shrink-0 rounded border border-[#E2E5E9] overflow-hidden">
                    <ProductVisual
                      imageUrl={item.product.imageUrl}
                      svgKey={item.product.svgKey}
                      name={item.product.name}
                      category={item.product.category}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#111317] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#5C6370] truncate">
                      {item.variantLabel} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-medium text-[#111317] tabular-nums shrink-0">
                    R
                    {(item.unitPrice * item.quantity).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code Input */}
            <div className="mt-5 pt-4 border-t border-[#E2E5E9]">
              <label htmlFor="chk-promo" className="block text-xs font-medium text-[#5C6370] mb-1.5">
                Promo Code (try <span className="font-mono text-[#111317]">LEGACY10</span>)
              </label>
              <div className="flex gap-2">
                <input
                  id="chk-promo"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 min-h-[40px] px-3 text-sm font-mono uppercase rounded-md border border-[#E2E5E9] bg-[#F8F9FA] focus:bg-white focus:border-[#0F4C81] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 min-h-[40px] text-xs font-semibold text-[#111317] bg-[#ECEEF1] hover:bg-[#E2E5E9] rounded-md transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-xs text-[#B91C1C] mt-1.5">{promoError}</p>}
              {appliedPromo && (
                <p className="text-xs text-[#0E7C5B] mt-1.5 font-medium">
                  Promo {appliedPromo} applied (10% off merchandise).
                </p>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="mt-5 pt-4 border-t border-[#E2E5E9] space-y-2.5 text-sm">
              <div className="flex justify-between text-[#4A505C]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  R{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#0E7C5B]">
                  <span>Discount (10%)</span>
                  <span className="font-mono tabular-nums">
                    -R{discount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#4A505C]">
                <span>Insured Shipping</span>
                <span className="font-mono tabular-nums">
                  {shippingCost === 0 ? 'Complimentary' : `R${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[#4A505C]">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono tabular-nums">
                  R{tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E2E5E9] text-base font-bold text-[#111317]">
                <span>Total Due</span>
                <span className="font-mono tabular-nums">
                  R{total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                Place Secure Order · R
                {total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </button>
          </aside>
        </form>
      </div>
    </section>
  );
}
