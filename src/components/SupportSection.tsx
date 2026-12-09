import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, Phone, Send } from 'lucide-react';

export function SupportSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [topic, setTopic] = useState('Product & Compatibility Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please describe your inquiry in at least 10 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const generatedTicket = `SUP-${Math.floor(10000 + Math.random() * 90000)}`;
    setTicketId(generatedTicket);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setOrderRef('');
    setTopic('Product & Compatibility Inquiry');
    setMessage('');
    setErrors({});
    setTicketId(null);
  };

  return (
    <section id="support" className="bg-white border-t border-[#E2E5E9] py-14 lg:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Customer Support Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#5C6370] mb-2">
              Customer Support · Hardware Desk
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111317] [text-wrap:balance]">
              Direct technical assistance from SOPHISTICATED LEGACY PTY LTD.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4A505C] mt-4">
              Whether you need compatibility advice for Thunderbolt peripherals, workstation
              configuration guidance, or warranty assistance, our engineering support team responds
              within one business day.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-[#E2E5E9] text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0F4C81] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#111317]">Email Support Desk</p>
                  <p className="text-[#5C6370]">info@slelectronics.co.za</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0F4C81] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#111317]">Telephone Assistance</p>
                  <p className="font-mono text-[#5C6370]">+27 68 143 9775 / </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#0F4C81] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#111317]">Operating Hours</p>
                  <p className="text-[#5C6370]">Monday – Saturday · 08:00 to 18:00 SAST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Integrated Customer Support Form */}
          <div className="lg:col-span-7 bg-[#F8F9FA] border border-[#E2E5E9] rounded-lg p-6 sm:p-8">
            {ticketId ? (
              <div className="py-8 text-center">
                <CheckCircle2
                  className="w-10 h-10 text-[#0E7C5B] mx-auto mb-3"
                  aria-hidden="true"
                />
                <p className="text-xs font-mono text-[#0E7C5B] font-medium">
                  Inquiry Logged · Reference #{ticketId}
                </p>
                <h3 className="font-display text-xl font-bold text-[#111317] mt-1">
                  Support Request Received
                </h3>
                <p className="text-sm text-[#4A505C] mt-2 max-w-md mx-auto">
                  Thank you, {name}. A confirmation has been prepared for{' '}
                  <span className="font-medium text-[#111317]">{email}</span> regarding{' '}
                  <span className="font-medium text-[#111317]">{topic}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="sup-name"
                      className="block text-xs font-semibold text-[#111317] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="sup-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-white focus:outline-none ${
                        errors.name
                          ? 'border-[#B91C1C]'
                          : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sup-email"
                      className="block text-xs font-semibold text-[#111317] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="sup-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={`w-full min-h-[42px] px-3.5 text-sm rounded-md border bg-white focus:outline-none ${
                        errors.email
                          ? 'border-[#B91C1C]'
                          : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="sup-topic"
                      className="block text-xs font-semibold text-[#111317] mb-1.5"
                    >
                      Support Topic
                    </label>
                    <select
                      id="sup-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[42px] px-3.5 text-sm rounded-md border border-[#E2E5E9] bg-white focus:border-[#0F4C81] focus:outline-none cursor-pointer"
                    >
                      <option value="Product & Compatibility Inquiry">
                        Product & Compatibility Inquiry
                      </option>
                      <option value="Order Status & Delivery">Order Status & Delivery</option>
                      <option value="Warranty & Technical Support">
                        Warranty & Technical Support
                      </option>
                      <option value="Corporate & Bulk Procurement">
                        Corporate & Bulk Procurement
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sup-order"
                      className="block text-xs font-semibold text-[#111317] mb-1.5"
                    >
                      Order Number (Optional)
                    </label>
                    <input
                      id="sup-order"
                      type="text"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      placeholder="e.g. SL-2026-4812"
                      className="w-full min-h-[42px] px-3.5 font-mono text-sm rounded-md border border-[#E2E5E9] bg-white focus:border-[#0F4C81] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sup-message"
                    className="block text-xs font-semibold text-[#111317] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="sup-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your hardware question, SKU, or order details..."
                    className={`w-full p-3.5 text-sm rounded-md border bg-white focus:outline-none ${
                      errors.message
                        ? 'border-[#B91C1C]'
                        : 'border-[#E2E5E9] focus:border-[#0F4C81]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#5C6370]">
                    Protected by 24-month manufacturer & storefront warranty coverage.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Support Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
