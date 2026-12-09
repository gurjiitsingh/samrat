"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { Chicle } from "next/font/google";
import ProductCardPrductOfMonth from "./ProductCardPOM";
import Image from "next/image";
 
 
const chicle = Chicle({ subsets: ["latin"], weight: "400" });

export default function BestOfMonth() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/products/featured", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch featured products");
        const products = await res.json();
        setFeaturedProducts(products);
      } catch (err) {
        console.error("Error fetching featured products:", err);
      }
    };
    fetchData();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount =
        direction === "left" ? -clientWidth / 1.5 : clientWidth / 1.5;

      scrollRef.current.scrollTo({
        left: scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };





return (
  <section className="relative w-full overflow-hidden bg-[#FFF8F0] pb-16 pt-0 md:pb-24">

    {/* Soft background decoration */}
    <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#F4D9C6]/40 blur-[100px]" />

    <div className="relative w-full">

      {/* Product carousel - starts at the top */}
      <div className="relative w-full">

        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll products left"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAD7C9] bg-white/95 text-[#A85F45] shadow-lg transition-all duration-300 hover:bg-[#A85F45] hover:text-white sm:left-6 md:left-8 md:h-12 md:w-12"
        >
          <FaChevronLeft />
        </button>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          aria-label="Scroll products right"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAD7C9] bg-white/95 text-[#A85F45] shadow-lg transition-all duration-300 hover:bg-[#A85F45] hover:text-white sm:right-6 md:right-8 md:h-12 md:w-12"
        >
          <FaChevronRight />
        </button>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex w-full gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide px-12 pb-6 sm:gap-6 sm:px-16 md:px-20"
        >

          {featuredProducts.length > 0 ? (

            featuredProducts.map((product, i) => (

              <div
                key={product.id ?? `${product.name}-${i}`}
                className="min-w-[260px] snap-center sm:min-w-[280px]"
              >

                {/* Product card */}
                <div className="group relative overflow-hidden rounded-b-2xl rounded-t-none border border-t-0 border-[#EAD7C9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                  {/* Product image */}
                  <div className="relative h-56 w-full overflow-hidden bg-[#F4E6DC]">

                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name || "Samrat Sweets"}
                        fill
                        sizes="(max-width: 640px) 260px, 280px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[#92796C]">
                        Image unavailable
                      </div>
                    )}

                  </div>

                  {/* Product details */}
                  <div className="p-4">

                    <h3 className="line-clamp-1 text-base font-bold text-[#684A3C]">
                      {product.name}
                    </h3>

                    {product.description && (
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#92796C]">
                        {product.description}
                      </p>
                    )}

                    {product.price != null && (
                      <p className="mt-3 text-lg font-bold text-[#A85F45]">
                        ₹{product.price}
                      </p>
                    )}

                  </div>

                </div>

              </div>

            ))

          ) : (

            [...Array(4)].map((_, i) => (

              <div
                key={i}
                className="min-w-[260px] animate-pulse overflow-hidden rounded-b-2xl border border-t-0 border-[#EAD7C9] bg-white sm:min-w-[280px]"
              >

                <div className="h-56 bg-[#F4E6DC]" />

                <div className="p-4">
                  <div className="mb-3 h-4 w-3/4 rounded-full bg-[#EAD7C9]" />
                  <div className="mb-3 h-3 w-1/2 rounded-full bg-[#F1E3D9]" />
                  <div className="h-4 w-1/3 rounded-full bg-[#EAD7C9]" />
                </div>

              </div>

            ))

          )}

        </div>

      </div>

      {/* Text content below images */}
      <div className="mx-auto mt-12 max-w-7xl px-5 text-center sm:px-8 md:mt-16">

        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[#EAD7C9] bg-white/80 px-5 py-2.5 shadow-sm">

          <span className="h-2 w-2 rounded-full bg-[#A85F45]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A85F45]">
            A Taste of Happiness
          </span>

          <span className="h-2 w-2 rounded-full bg-[#A85F45]" />

        </div>

        <h2
          className={`${chicle.className} text-4xl uppercase leading-tight text-[#684A3C] sm:text-5xl md:text-6xl`}
        >
          Our Most Loved
          <span className="block text-[#A85F45]">
            Sweets & Treats
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#92796C] md:text-base">
          Every sweet tells a story of tradition, quality and love.
          Explore the favourites that bring happiness to every occasion.
        </p>

        <div className="mt-7 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#D9B9A5]" />
          <span className="h-2.5 w-2.5 rotate-45 border border-[#A85F45]" />
          <span className="h-px w-12 bg-[#D9B9A5]" />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A85F45]">
          Sharing Sweetness Since 1992
        </p>

      </div>

    </div>

  </section>
);




}