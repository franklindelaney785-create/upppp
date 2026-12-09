import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, ShoppingBag, X } from 'lucide-react';
import { filterStoreItems, formatCurrency } from '../../shared/catalog';
import type { StoreCategory, StoreItem, StoreSort } from '../../shared/types';
import { WpCartIcon } from './ClassicIcons';

interface OnlineStoreSectionProps {
  items: StoreItem[];
  cartCount: number;
  onAddToCart: (item: StoreItem) => void;
  onOpenCart: () => void;
}

const CATEGORIES: StoreCategory[] = [
  'All',
  'Furniture',
  'Porcelain & Silver',
  'Lighting & Brass',
  'Mirrors & Wall Decor',
  'Botanical & Decor',
];

export function OnlineStoreSection({
  items,
  cartCount,
  onAddToCart,
  onOpenCart,
}: OnlineStoreSectionProps) {
  const [category, setCategory] = useState<StoreCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<StoreSort>('featured');
  const [activeProduct, setActiveProduct] = useState<StoreItem | null>(null);

  const catalogItems = useMemo(
    () => items.filter((item) => !item.gallerySpotlight),
    [items]
  );

  const filteredItems = useMemo(
    () => filterStoreItems(catalogItems, category, searchQuery, sortBy),
    [catalogItems, category, searchQuery, sortBy]
  );

  const showCuratorialHero =
    category === 'All' &&
    searchQuery.trim() === '' &&
    sortBy === 'featured' &&
    filteredItems.length > 0;

  const featureItem = showCuratorialHero ? filteredItems[0] : null;
  const gridItems = showCuratorialHero ? filteredItems.slice(1) : filteredItems;

  return (
    <section
      id="online-store"
      className="py-24 md:py-32 bg-[#EFE7D7] text-[#141D18]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <h2
              className="font-display text-[42px] sm:text-[58px] lg:text-[66px] font-medium leading-[0.98] tracking-[-0.02em] text-[#141D18]"
              style={{ textWrap: 'balance' }}
            >
              Online Store &amp; Curated Finds
            </h2>
            <p className="mt-4 text-[16px] text-[#455049]">
              Mirrors, porcelain, silver, lighting, and heirloom furniture ready for Springfield pickup or regional delivery.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-semibold text-[#FAF6EE] bg-[#1F3A2B] hover:bg-[#14271D] rounded-lg self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 shadow-[0_10px_24px_rgba(20,39,29,0.18)]"
          >
            <WpCartIcon className="w-4 h-4 text-[#DFC082]" />
            <span>Shopping Bag</span>
            <span className="tabular-nums text-[#DFC082]">({cartCount})</span>
          </button>
        </div>

        {/* Seamless Borderless Filter Bar */}
        <div className="mt-10 rounded-[14px] bg-[#FBF8F2] p-2.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3 shadow-[0_12px_32px_rgba(15,25,20,0.05)]">
          <div
            role="tablist"
            aria-label="Filter store items by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 text-[13.5px] font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#1F3A2B] text-[#FAF6EE]'
                      : 'text-[#525E57] hover:text-[#141D18] hover:bg-[#EFE7D7]/70'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 sm:w-[240px]">
              <Search className="w-4 h-4 text-[#525E57] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="store-search" className="sr-only">
                Search estate treasures
              </label>
              <input
                id="store-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mirrors, brass..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg text-[13.5px] bg-[#EFE7D7] text-[#141D18] placeholder-[#6B766F] focus:outline-none focus:ring-2 focus:ring-[#1F3A2B]/35"
              />
            </div>

            <label htmlFor="store-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="store-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as StoreSort)}
              className="px-4 py-2.5 rounded-lg text-[13.5px] bg-[#EFE7D7] text-[#141D18] focus:outline-none focus:ring-2 focus:ring-[#1F3A2B]/35 cursor-pointer"
            >
              <option value="featured">Sort: Curated Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Curatorial Feature Card + 3-Column Luminous Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 p-12 rounded-[16px] text-center bg-[#FFFFFF]">
            <p className="font-display text-[30px] font-medium text-[#141D18]">
              No treasures match your current filter.
            </p>
            <p className="mt-2 text-[14.5px] text-[#525E57]">
              Try clearing your search keyword or viewing all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
              }}
              className="mt-6 px-7 py-3 text-[13.5px] font-semibold text-[#FAF6EE] bg-[#1F3A2B] hover:bg-[#14271D] rounded-lg cursor-pointer"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <>
            {featureItem && (
              <article className="mt-10 rounded-[18px] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(15,25,20,0.07)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => setActiveProduct(featureItem)}
                    aria-label={`Inspect details for ${featureItem.name}`}
                    className="aspect-[16/10] w-full rounded-[12px] bg-[#EFE7D7] overflow-hidden cursor-pointer block text-left"
                  >
                    <img
                      src={featureItem.imageUrl}
                      alt={featureItem.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[13px] font-semibold text-[#9A7434] tabular-nums">
                      <span>{featureItem.category}</span>
                      <span className="text-[#1F3A2B]">
                        {featureItem.inStock <= 0
                          ? 'Reserved'
                          : `${featureItem.inStock} Available`}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-[32px] sm:text-[38px] font-medium text-[#141D18] leading-[1.08]">
                      {featureItem.name}
                    </h3>

                    <p className="mt-2 text-[14px] text-[#525E57]">{featureItem.era}</p>

                    <dl className="mt-6 rounded-[12px] bg-[#F7F3EA] p-4 space-y-2 text-[13.5px]">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#525E57]">Dimensions</dt>
                        <dd className="font-medium text-[#141D18] text-right tabular-nums">
                          {featureItem.dimensions}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#525E57]">Provenance</dt>
                        <dd className="font-medium text-[#141D18] text-right">
                          {featureItem.provenance}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4">
                    <span className="text-[26px] font-semibold text-[#141D18] tabular-nums">
                      {formatCurrency(featureItem.price)}
                    </span>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(featureItem)}
                        className="text-[13.5px] font-semibold text-[#1F3A2B] hover:text-[#9A7434] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        disabled={featureItem.inStock <= 0}
                        onClick={() => onAddToCart(featureItem)}
                        className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-semibold text-[#FAF6EE] bg-[#1F3A2B] hover:bg-[#14271D] disabled:bg-[#B8B1A3] rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#DFC082]" />
                        <span>{featureItem.inStock <= 0 ? 'Sold' : 'Add to Bag'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )}

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridItems.map((product) => {
                const soldOut = product.inStock <= 0;
                return (
                  <article
                    key={product.id}
                    className="group rounded-[16px] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col shadow-[0_14px_36px_rgba(15,25,20,0.06)]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      aria-label={`Inspect details for ${product.name}`}
                      className="aspect-[4/3] w-full rounded-[10px] bg-[#EFE7D7] overflow-hidden cursor-pointer text-left block"
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </button>

                    <div className="pt-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[12.5px] font-semibold text-[#9A7434] tabular-nums">
                          <span>{product.category}</span>
                          <span className="text-[#1F3A2B]">
                            {soldOut ? 'Reserved' : `${product.inStock} Available`}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-[24px] font-medium text-[#141D18] leading-snug">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-[13px] text-[#525E57]">{product.era}</p>
                      </div>

                      <div className="mt-6 pt-2 flex items-center justify-between gap-3">
                        <span className="text-[19px] font-semibold text-[#141D18] tabular-nums">
                          {formatCurrency(product.price)}
                        </span>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-[13px] font-semibold text-[#1F3A2B] hover:text-[#9A7434] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            disabled={soldOut}
                            onClick={() => onAddToCart(product)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-[#FAF6EE] bg-[#1F3A2B] hover:bg-[#14271D] disabled:bg-[#B8B1A3] rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-[#DFC082]" />
                            <span>{soldOut ? 'Sold' : 'Add to Bag'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Product Provenance & Quick View Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-title"
        >
          <div className="w-full max-w-[840px] rounded-[16px] bg-[#0F1914] text-[#FAF6EE] overflow-hidden my-auto shadow-2xl">
            <div className="flex items-center justify-between px-7 py-5 bg-[#16241D]">
              <p className="text-[13px] font-medium text-[#DFC082]">
                {activeProduct.category} · {activeProduct.era}
              </p>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close item details"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-[#21342B] text-[#FAF6EE] hover:bg-[#2A4236] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 max-h-[82vh] overflow-y-auto">
              <div className="md:col-span-6 aspect-[4/3] rounded-[12px] overflow-hidden bg-[#16241D]">
                <img
                  src={activeProduct.imageUrl}
                  alt={activeProduct.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="md:col-span-6 flex flex-col justify-between">
                <div>
                  <h3
                    id="pdp-title"
                    className="font-display text-[32px] font-medium text-[#FAF6EE] leading-tight"
                  >
                    {activeProduct.name}
                  </h3>
                  <p className="mt-2 text-[22px] font-semibold text-[#DFC082] tabular-nums">
                    {formatCurrency(activeProduct.price)}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-[#C4CEC6]">
                    {activeProduct.description}
                  </p>

                  <dl className="mt-5 rounded-[12px] bg-[#16241D] p-4 space-y-2.5 text-[13.5px]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9AA89E]">Dimensions</dt>
                      <dd className="text-[#FAF6EE] font-medium text-right tabular-nums">
                        {activeProduct.dimensions}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9AA89E]">Condition</dt>
                      <dd className="text-[#FAF6EE] font-medium text-right">
                        {activeProduct.condition}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9AA89E]">Provenance</dt>
                      <dd className="text-[#FAF6EE] font-medium text-right">
                        {activeProduct.provenance}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    disabled={activeProduct.inStock <= 0}
                    onClick={() => {
                      onAddToCart(activeProduct);
                      setActiveProduct(null);
                    }}
                    className="w-full py-3.5 px-6 text-[14px] font-semibold text-[#0F1914] bg-[#DFC082] hover:bg-[#EBCE92] disabled:opacity-50 rounded-lg cursor-pointer transition-colors duration-150"
                  >
                    {activeProduct.inStock <= 0
                      ? 'Item Reserved'
                      : `Add to Shopping Bag — ${formatCurrency(activeProduct.price)}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
