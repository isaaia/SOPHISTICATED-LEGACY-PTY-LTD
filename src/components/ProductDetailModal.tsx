import { useEffect, useState } from 'react';
import { Minus, Plus, X, Check } from 'lucide-react';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantLabel: string, unitPrice: number, qty: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setQuantity(1);
    setAddedFeedback(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const unitPrice = product.price + activeVariant.priceDelta;

  const handleAdd = () => {
    onAddToCart(product, activeVariant.label, unitPrice, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E2E5E9] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E5E9]">
          <p className="text-xs font-mono text-[#5C6370]">
            {product.category} · {product.sku} · {product.stockStatus}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-10 h-10 inline-flex items-center justify-center text-[#5C6370] hover:text-[#111317] hover:bg-[#ECEEF1] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
          <div className="md:col-span-6 space-y-4">
            <div className="rounded-md overflow-hidden border border-[#E2E5E9]">
              <ProductVisual
                imageUrl={product.imageUrl}
                svgKey={product.svgKey}
                name={product.name}
                category={product.category}
              />
            </div>

            {/* Technical Specifications Table */}
            <div className="border border-[#E2E5E9] rounded-md divide-y divide-[#ECEEF1]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                >
                  <span className="text-[#5C6370]">{spec.label}</span>
                  <span className="font-mono font-medium text-[#111317] tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col">
            <h2
              id="pdp-modal-title"
              className="font-display text-2xl font-bold text-[#111317] leading-tight"
            >
              {product.name}
            </h2>
            <p className="font-mono text-xl font-medium text-[#111317] tabular-nums mt-2">
              R{unitPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-sm leading-relaxed text-[#4A505C] mt-4">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#111317] mb-2">
                Select Configuration
              </p>
              <div className="space-y-2">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  const variantPrice = product.price + variant.priceDelta;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 min-h-[42px] text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#0F4C81] bg-[#F8F9FA] text-[#111317]'
                          : 'border-[#E2E5E9] bg-white text-[#4A505C] hover:border-[#B8C0CA]'
                      }`}
                    >
                      <span>{variant.label}</span>
                      <span className="font-mono tabular-nums">
                        R{variantPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Primary Purchase CTA */}
            <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#E2E5E9] rounded-md bg-[#F8F9FA]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 inline-flex items-center justify-center text-[#111317] hover:bg-[#ECEEF1] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 inline-flex items-center justify-center text-[#111317] hover:bg-[#ECEEF1] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 min-w-[180px] min-h-[44px] px-6 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#0E7C5B] text-white'
                    : 'bg-[#0F4C81] hover:bg-[#0B3A63] text-white'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <span>
                    Add to Bag · R
                    {(unitPrice * quantity).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
