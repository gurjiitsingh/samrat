
"use client";

import Link from "next/link";
import React from "react";
import { useLanguage } from "@/store/LanguageContext";
import { Cinzel, Lato, Roboto, Abel } from "next/font/google";
import {
  FaArrowRight,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const abel = Abel({
  subsets: ["latin"],
  weight: "400",
});

const fonts = {
  Cinzel: cinzel,
  Abel: abel,
  Lato: lato,
  Roboto: roboto,
};

const fontTitle =
  fonts[process.env.NEXT_PUBLIC_FONT_TITLE as keyof typeof fonts] || cinzel;

const fontDescription =
  fonts[process.env.NEXT_PUBLIC_FONT_DESCRIPTION as keyof typeof fonts] || lato;

const fontPrice =
  fonts[process.env.NEXT_PUBLIC_FONT_PRICE as keyof typeof fonts] || roboto;

type FooterLink = {
  href: string;
  name: string;
};

type Props = {
  outlet?: any;
};

export default function Footer({ outlet }: Props) {
  const { TEXT, BRANDING } = useLanguage();

  // Brand fallback
  const fallbackBrand = {
    brand_name:
      outlet?.outletName || BRANDING?.brand_name || "Samrat Sweets",

    poweredBy: BRANDING?.poweredBy || "Powered by",

    poweredByUrl:
      BRANDING?.poweredByUrl || "https://www.gstadeveloper.com",

    copyright: {
      prefix: BRANDING?.copyright?.prefix || "Copyright ©",

      suffix:
        BRANDING?.copyright?.suffix || "All Rights Reserved by",

      company:
        outlet?.outletName ||
        BRANDING?.copyright?.company ||
        "",
    },
  };

  // Text fallback
  const fallbackText = {
    logo_alt: TEXT?.logo_alt || "Restaurant Logo",

    sections: {
      links: {
        title: BRANDING?.sections?.links?.title || "Explore",

        items: BRANDING?.sections?.links?.items || [
          { name: "Home", href: "/" },
          { name: "Sweets", href: "/shop" },
          { name: "About Us", href: "/about" },
          { name: "Contact", href: "/contact" },
          { name: "Bulk Orders", href: "/contact" },
        ],
      },

      company: {
        title: BRANDING?.sections?.company?.title || "Information",

        items: BRANDING?.sections?.company?.items || [
          { name: "Privacy Policy", href: "/privacy" },
          { name: "Terms of Service", href: "/terms" },
        ],
      },

      social: {
        title: BRANDING?.sections?.social?.title || "Follow Us",
      },
    },
  };

  // Safe company website name
  let companyName =
    outlet?.outletName || fallbackBrand.brand_name;

  try {
    if (outlet?.web) {
      const website = outlet.web.startsWith("http")
        ? outlet.web
        : `https://${outlet.web}`;

      companyName = new URL(website).hostname.replace(/^www\./, "");
    }
  } catch {
    companyName =
      outlet?.outletName || fallbackBrand.brand_name;
  }

  // Safe powered-by hostname
  let poweredByName = fallbackBrand.poweredByUrl;

  try {
    poweredByName = new URL(fallbackBrand.poweredByUrl).hostname.replace(
      /^www\./,
      ""
    );
  } catch {
    poweredByName = fallbackBrand.poweredByUrl;
  }

  return (
    <footer className="relative overflow-hidden border-t border-[#EAD7C9] bg-[#FFF8F0] text-[#684A3C]">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#F4D9C6]/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#EAB99B]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 md:pt-20 lg:px-12">

        {/* Brand message */}
        <div className="mb-14 flex flex-col items-start justify-between gap-8 border-b border-[#EAD7C9] pb-12 md:flex-row md:items-center">

          <div className="max-w-xl">

            <Link href="/" className="inline-flex items-center">

              <img
                src={outlet?.logo || "/logo.png"}
                alt={fallbackText.logo_alt}
                className="h-20 w-auto object-contain md:h-24"
              />

            </Link>

            <h2
              className={`${fontTitle.className} mt-4 text-xl font-semibold tracking-wide text-[#684A3C] md:text-2xl`}
            >
              {fallbackBrand.brand_name}
            </h2>

            <p className={`${fontDescription.className} mt-3 max-w-md text-sm leading-7 text-[#92796C]`}>
              Bringing you the authentic taste of traditional Indian
              sweets, crafted with quality ingredients and generations
              of love.
            </p>

          </div>

          {/* Brand highlight */}
          <div className="rounded-2xl border border-[#EAD7C9] bg-white/70 px-7 py-5 shadow-sm">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A85F45]">
              Our Promise
            </p>

            <p className={`${fontTitle.className} mt-2 text-lg font-semibold text-[#684A3C]`}>
              Sweetness in Every Bite
            </p>

            <p className="mt-1 text-xs text-[#92796C]">
              Sharing happiness since 1992
            </p>

          </div>

        </div>

        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Explore */}
          <div>

            <h3 className={`${fontTitle.className} mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#684A3C]`}>
              {fallbackText.sections.links.title}
            </h3>

            <ul className="space-y-4">

              {fallbackText.sections.links.items.map(
                (item: FooterLink, idx: number) => (

                  <li key={idx}>

                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-sm text-[#92796C] transition-colors duration-200 hover:text-[#A85F45]"
                    >
                      <span>{item.name}</span>

                      <FaArrowRight className="text-[9px] opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100" />

                    </Link>

                  </li>

                )
              )}

            </ul>

          </div>

          {/* Company */}
          <div>

            <h3 className={`${fontTitle.className} mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#684A3C]`}>
              {fallbackText.sections.company.title}
            </h3>

            <ul className="space-y-4">

              {fallbackText.sections.company.items.map(
                (item: FooterLink, idx: number) => (

                  <li key={idx}>

                    <Link
                      href={item.href}
                      className="text-sm text-[#92796C] transition-colors duration-200 hover:text-[#A85F45]"
                    >
                      {item.name}
                    </Link>

                  </li>

                )
              )}

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className={`${fontTitle.className} mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#684A3C]`}>
              Contact
            </h3>

            <div className="space-y-4 text-sm text-[#92796C]">

              {outlet?.phone && (
                <a
                  href={`tel:${outlet.phone}`}
                  className="block transition-colors hover:text-[#A85F45]"
                >
                  {outlet.phone}
                </a>
              )}

              {outlet?.email && (
                <a
                  href={`mailto:${outlet.email}`}
                  className="block break-all transition-colors hover:text-[#A85F45]"
                >
                  {outlet.email}
                </a>
              )}

              {outlet?.city && (
                <p>{outlet.city}</p>
              )}

            </div>

          </div>

          {/* Social media */}
          <div>

            <h3 className={`${fontTitle.className} mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#684A3C]`}>
              {fallbackText.sections.social.title}
            </h3>

            <p className="mb-5 text-sm leading-6 text-[#92796C]">
              Follow us for delicious updates, festive specials
              and a little everyday sweetness.
            </p>

            {/* Add your actual social URLs here */}
            <div className="flex items-center gap-3">

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAD7C9] bg-white text-[#A85F45] transition-all hover:border-[#A85F45] hover:bg-[#A85F45] hover:text-white"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAD7C9] bg-white text-[#A85F45] transition-all hover:border-[#A85F45] hover:bg-[#A85F45] hover:text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAD7C9] bg-white text-[#A85F45] transition-all hover:border-[#A85F45] hover:bg-[#A85F45] hover:text-white"
              >
                <FaYoutube />
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Footer bottom */}
      <div className="relative border-t border-[#EAD7C9] bg-[#FBEFE5]">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left lg:px-12">

          <p className="text-xs leading-6 text-[#92796C]">

            {fallbackBrand.copyright.prefix}{" "}
            {new Date().getFullYear()}{" "}

            {fallbackBrand.copyright.suffix}{" "}

            <span className="font-bold text-[#684A3C]">
              {companyName}
            </span>

          </p>

          <p className="text-xs text-[#92796C]">

            {fallbackBrand.poweredBy}{" "}

            <a
              href={fallbackBrand.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#A85F45] transition-colors hover:text-[#684A3C]"
            >
              {poweredByName}
            </a>

          </p>

        </div>

      </div>

    </footer>
  );
}
