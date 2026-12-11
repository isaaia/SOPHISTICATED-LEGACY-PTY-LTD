import { useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, Lock, Headphones } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/products';

interface HeroProps {
  onBrowseCatalog: () => void;
  onContactSupport: () => void;
}

export function Hero({ onBrowseCatalog, onContactSupport }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-[#E2E5E9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Storefront Focal Point */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#5C6370] tracking-wide mb-4">
              Computers · Smartphones · Engineered Cables
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#111317] [text-wrap:balance] mb-5">
              Hardware built for enduring daily precision.
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#4A505C] max-w-[48ch] mb-8">
              SOPHISTICATED LEGACY PTY LTD curates workstations, flagship 5G handsets, and
              certified high-bandwidth cables engineered for professionals and modern studios.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3A63] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onContactSupport}
                className="inline-flex items-center px-5 py-3 min-h-[44px] text-sm font-medium text-[#111317] bg-[#F8F9FA] hover:bg-[#ECEEF1] border border-[#E2E5E9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Customer Support
              </button>
            </div>
          </div>

          {/* Right Column: Studio Showcase Photography */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-lg overflow-hidden bg-[#ECEEF1] border border-[#E2E5E9] aspect-video lg:aspect-auto lg:min-h-105">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="SOPHISTICATED LEGACY PTY LTD anodized laptop, titanium smartphone, and braided USB-C cable"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#ECEEF1]">
                  <p className="font-display text-lg font-semibold text-[#111317]">
                    SOPHISTICATED LEGACY PTY LTD
                  </p>
                  <p className="text-sm text-[#5C6370] mt-1">
                    Workstations · Titanium Handsets · Certified Interconnects
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Store Assurance Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-10 border-t border-[#E2E5E9]">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#111317]">24-Month Hardware Warranty</h2>
              <p className="text-xs text-[#5C6370] mt-0.5">
                Direct replacement coverage on all computers, phones, and cables.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#111317]">Insured Courier Dispatch</h2>
              <p className="text-xs text-[#5C6370] mt-0.5">
                Complimentary standard shipping on orders above R250.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#111317]">Encrypted Checkout</h2>
              <p className="text-xs text-[#5C6370] mt-0.5">
                256-bit TLS verification with Card, EFT, and Cash on Delivery options.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Headphones className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-[#111317]">Dedicated Technical Desk</h2>
              <p className="text-xs text-[#5C6370] mt-0.5">
                Direct hardware consultation and post-purchase support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
