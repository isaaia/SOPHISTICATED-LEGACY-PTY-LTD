import { useEffect } from 'react';
import { Lock, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 250;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E2E5E9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E5E9] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#0F4C81]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#111317]">
              Shopping Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center text-[#5C6370] hover:text-[#111317] hover:bg-[#ECEEF1] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#F8F9FA] border-b border-[#E2E5E9]">
            <p className="text-xs text-[#4A505C] mb-2">
              {remainingForFreeShipping === 0
                ? 'Complimentary insured courier shipping unlocked.'
                : `Add R${remainingForFreeShipping.toLocaleString('en-ZA', {
                    minimumFractionDigits: 2,
                  })} more for complimentary insured shipping.`}
            </p>
            <div className="w-full h-1.5 bg-[#E2E5E9] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0F4C81] transition-all duration-200"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#ECEEF1]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#B8C0CA] mb-3" strokeWidth={1.5} />
              <p className="font-display text-base font-semibold text-[#111317]">
                Your bag is empty
              </p>
              <p className="text-sm text-[#5C6370] mt-1 mb-6 max-w-[28ch]">
                Add a workstation, smartphone, or certified cable from the catalog.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="py-4 flex gap-4">
                <div className="w-20 shrink-0 rounded border border-[#E2E5E9] overflow-hidden self-start">
                  <ProductVisual
                    imageUrl={item.product.imageUrl}
                    svgKey={item.product.svgKey}
                    name={item.product.name}
                    category={item.product.category}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[#111317] truncate">
                      {item.product.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label={`Remove ${item.product.name}`}
                      className="p-1 text-[#5C6370] hover:text-[#B91C1C] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#5C6370] mt-0.5 truncate">{item.variantLabel}</p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#E2E5E9] rounded bg-[#F8F9FA]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#111317] hover:bg-[#ECEEF1] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#111317] hover:bg-[#ECEEF1] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-medium text-[#111317] tabular-nums">
                      R
                      {(item.unitPrice * item.quantity).toLocaleString('en-ZA', {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Subtotal & Checkout CTA */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E2E5E9] bg-[#F8F9FA] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4A505C]">Subtotal</span>
              <span className="font-mono text-base font-semibold text-[#111317] tabular-nums">
                R{subtotal.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="text-xs text-[#5C6370]">
              Taxes and delivery options calculated at secure checkout.
            </p>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full min-h-[46px] px-6 py-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Proceed to Secure Checkout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
