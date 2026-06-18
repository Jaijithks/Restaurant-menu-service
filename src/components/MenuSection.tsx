"use client";

import { useState, useMemo } from "react";
import { MENU_ITEMS, CATEGORIES, MenuItem } from "./MenuData";

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="menu-section" className="py-24 px-4 max-w-6xl mx-auto w-full">
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-4 tracking-wider text-gold-500 animate-glow">
          Our Exquisite Menu
        </h2>
        <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-4"></div>
        <p className="text-dark-300 max-w-md mx-auto text-sm md:text-base font-light">
          Savor our traditional Yemeni Mandi and premium charcoal-grilled Al-Fahm, prepared with freshly ground spices.
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-12 relative px-2">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gold-500/60" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search for Mandi, Grills, Mojitos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3.5 bg-dark-800/80 rounded-full border border-gold-500/20 text-[#f5efe6] placeholder-dark-400 focus:outline-none focus:border-gold-500/70 focus:ring-1 focus:ring-gold-500/50 transition-all text-sm md:text-base shadow-inner backdrop-blur-md"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-6 flex items-center text-dark-400 hover:text-gold-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Category Filter Buttons */}
      <div className="w-full overflow-x-auto no-scrollbar mb-16 pb-2">
        <div className="flex justify-start md:justify-center items-center gap-3 px-4 min-w-max">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-gold-600 to-gold-400 text-dark-950 font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)] border border-gold-400"
                    : "bg-dark-800/50 text-dark-200 border border-gold-500/10 hover:border-gold-500/40 hover:text-gold-400 hover:bg-dark-800/80"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Decorative Subtle Light effect on hover */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-gold-500/5 rounded-full blur-2xl group-hover:bg-gold-500/10 transition-all duration-500"></div>
              
              <div>
                {/* Header: Rating & Special Badges */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-1.5 bg-gold-900/40 border border-gold-500/20 px-2.5 py-1 rounded-md text-xs font-semibold text-gold-300">
                    <svg className="w-3.5 h-3.5 fill-gold-500 text-gold-500" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>{item.rating.toFixed(1)}</span>
                  </div>

                  <div className="flex gap-1.5">
                    {item.isSpicy && (
                      <span
                        title="Spicy"
                        className="bg-red-950/50 border border-red-500/30 p-1.5 rounded-md text-[10px] text-red-400"
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2C11.5 2 11 2.5 11 3C11 4.5 10 5.5 8.5 5.5C8 5.5 7.5 6 7.5 6.5C7.5 7.5 6.5 8.5 5 8.5C4.5 8.5 4 9 4 9.5C4 10.5 3 11.5 1.5 11.5C1 11.5 0.5 12 0.5 12.5C0.5 15.5 2.5 18 5.5 19C7 19.5 8.5 19.5 10 19C15 17.5 20.5 14 22 9.5C23.5 5 21.5 3 19 3C17.5 3 16 3.5 15 4.5C14 3.5 13 2 12 2Z" />
                        </svg>
                      </span>
                    )}
                    {item.isVegetarian && (
                      <span
                        title="Vegetarian"
                        className="bg-emerald-950/50 border border-emerald-500/30 p-1.5 rounded-md text-[10px] text-emerald-400"
                      >
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M17 2H14C8.48 2 4 6.48 4 12C4 13.62 4.39 15.15 5.07 16.51L2 22L7.49 18.93C8.85 19.61 10.38 20 12 20C17.52 20 22 15.52 22 10V7C22 4.24 19.76 2 17 2ZM12 18C7.58 18 4 14.42 4 10C4 9.5 4.05 9.03 4.13 8.56C6.72 9.77 8.71 12.03 9.61 14.88C9.72 15.22 10.05 15.42 10.39 15.39C10.73 15.36 11.01 15.11 11.04 14.77C11.39 11.07 13.97 7.97 17.5 6.94C17.78 7.92 18 8.94 18 10C18 14.42 14.42 18 12 18Z" />
                        </svg>
                      </span>
                    )}
                    {item.tag && (
                      <span className="bg-gold-500 text-dark-950 font-bold uppercase text-[9px] px-2 py-1 rounded tracking-wider shadow-[0_2px_8px_rgba(212,175,55,0.2)]">
                        {item.tag}
                      </span>
                    )}
                  </div>
                </div>

                {/* Name */}
                <h3 className="font-cinzel text-xl font-bold tracking-wide text-[#f5efe6] mb-2 group-hover:text-gold-300 transition-colors">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="text-dark-300 text-xs md:text-sm font-light leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom: Price */}
              <div className="flex justify-between items-center border-t border-gold-500/10 pt-4 mt-auto">
                <span className="text-dark-400 text-xs tracking-wider uppercase">Price</span>
                <span className="font-cinzel text-xl font-bold text-gold-400">
                  ₹{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12 glass-card rounded-2xl max-w-md mx-auto border border-dashed border-gold-500/20 px-6">
          <svg className="w-12 h-12 text-gold-500/40 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          <h4 className="font-cinzel text-lg font-bold text-gold-400 mb-2">No Dishes Found</h4>
          <p className="text-dark-300 text-sm font-light mb-6">
            We couldn't find any dishes matching your filters or search query.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-6 py-2 rounded-full bg-gold-500 text-dark-950 font-semibold text-xs tracking-wider hover:bg-gold-400 transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
}
