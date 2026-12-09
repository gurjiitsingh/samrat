"use client";

import Image from "next/image";
import { FaFire, FaStar } from "react-icons/fa";
import { Chicle } from "next/font/google";
import Link from "next/link";

const chicle = Chicle({
  subsets: ["latin"],
  weight: "400",
});

export default function HeroSectionCustom() {


return (
  <section className="relative isolate min-h-[90vh] w-full overflow-hidden bg-[#FFF8F0]">

    {/* Background image */}
    <Image
      src="/images/hero-16.jpg"
      alt="Traditional Indian sweets at Samrat Sweets"
      fill
      priority
      sizes="100vw"
      className="pointer-events-none z-0 scale-105 object-cover"
    />

    {/* Light image overlays */}
    <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#FFF8F0]/95 via-[#FFF8F0]/80 to-[#FFF8F0]/15" />

    <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#FFF8F0]/60 via-transparent to-[#FFF8F0]/20" />

    {/* Soft peach glow */}
    <div className="pointer-events-none absolute -left-20 top-1/4 z-[3] h-80 w-80 rounded-full bg-[#EAB99B]/30 blur-[100px]" />

    {/* Main content */}
    <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl items-center px-6 py-24 md:px-12 lg:px-16">

      <div className="max-w-2xl text-[#684A3C]">

        {/* Brand badge */}
        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D9B9A5] bg-white/70 px-5 py-2.5 backdrop-blur-sm">

          <span className="h-2 w-2 rounded-full bg-[#A85F45]" />

          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A85F45]">
            Since 1992
          </span>

          <span className="h-4 w-px bg-[#D9B9A5]" />

          <span className="text-xs tracking-wide text-[#80675B]">
            A Legacy of Sweetness
          </span>

        </div>

        {/* Heading */}
        <h1
          className={`${chicle.className} mb-7 text-5xl leading-[1.15] tracking-wide sm:text-6xl md:text-7xl lg:text-[82px]`}
        >
         Samrat Sweets – 
          <span className="block text-[#A85F45]">
            Traditional
          </span>
          Indian Sweets
        </h1>

        {/* Decorative divider */}
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-16 bg-[#A85F45]" />
          <span className="h-2 w-2 rotate-45 border border-[#A85F45]" />
          <span className="h-px w-8 bg-[#D9B9A5]" />
        </div>

        {/* Description */}
        <p className="mb-9 max-w-lg text-sm leading-7 text-[#80675B] sm:text-base sm:leading-8">
          Discover the authentic taste of India with Samrat Sweets.
          Crafted with pure ingredients, traditional recipes and
          generations of love in every bite.
        </p>

        {/* Buttons */}
        <div className="relative z-20 flex flex-wrap gap-4">

          <Link
            href="/menu"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#A85F45] px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#A85F45]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#8F4D37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F45]"
          >
            Explore Our Sweets
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#A85F45]/50 bg-white/60 px-8 py-4 text-sm font-semibold tracking-wide text-[#684A3C] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85F45]"
          >
            Bulk Orders
          </Link>

        </div>

        {/* Brand highlights */}
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#D9B9A5]/70 pt-7">

          <div>
            <p className="text-2xl font-bold text-[#A85F45]">
              1992
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#92796C]">
              Established
            </p>
          </div>

          <div className="h-10 w-px bg-[#D9B9A5]" />

          <div>
            <p className="text-sm font-bold text-[#684A3C]">
              Pure Ingredients
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#92796C]">
              Quality You Trust
            </p>
          </div>

          <div className="h-10 w-px bg-[#D9B9A5]" />

          <div>
            <p className="text-sm font-bold text-[#684A3C]">
              Authentic Recipes
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#92796C]">
              Taste of Tradition
            </p>
          </div>

        </div>

      </div>
    </div>

    {/* Floating quality card */}
    <div className="pointer-events-none absolute bottom-7 right-5 z-10 hidden items-center gap-4 rounded-2xl border border-[#EAD7C9] bg-white/90 px-6 py-5 shadow-xl backdrop-blur-md sm:flex md:bottom-12 md:right-12">

      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FBE9DC]">
        <FaStar aria-hidden="true" className="text-xl text-[#A85F45]" />
      </div>

      <div>
        <p className="font-serif text-base font-bold text-[#684A3C]">
          Made with Love
        </p>
        <p className="mt-1 text-xs text-[#92796C]">
          Pure Ingredients. Authentic Taste.
        </p>
      </div>

    </div>

  </section>
);


}
