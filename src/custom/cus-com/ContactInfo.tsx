
"use client";

import {
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function ContactInfo({ outlet, schedule }: any) {
  if (!outlet) return null;

  const address = [
    outlet.addressLine1,
    outlet.addressLine2,
    outlet.city,
  ].filter(Boolean).join(", ");

  const phones = [outlet.phone, outlet.phone2].filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-[#FFF8F0] px-5 py-16 sm:px-8 md:py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#F4D9C6]/40 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#EAB99B]/20 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 text-center">

          <span className="inline-flex items-center rounded-full border border-[#EAD7C9] bg-white px-5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A85F45]">
            We'd Love to Hear From You
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold text-[#684A3C] sm:text-4xl md:text-5xl">
            Visit or Contact Us
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#92796C] md:text-base">
            Have a question or planning a special order?
            We're always happy to help you.
          </p>

        </div>

        {/* Information cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {/* Address */}
          <div className="group rounded-3xl border border-[#EAD7C9] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBE9DC] text-[#A85F45] transition-colors group-hover:bg-[#A85F45] group-hover:text-white">
              <FaMapMarkedAlt className="text-xl" />
            </div>

            <h3 className="mb-3 text-base font-bold text-[#684A3C]">
              Visit Our Store
            </h3>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A85F45]">
              {outlet.outletName}
            </p>

            <p className="text-sm leading-6 text-[#92796C]">
              {address || "Address not available"}
            </p>

            {address && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#A85F45] hover:text-[#684A3C]"
              >
                Get Directions
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            )}

          </div>

          {/* Phone */}
          <div className="group rounded-3xl border border-[#EAD7C9] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBE9DC] text-[#A85F45] transition-colors group-hover:bg-[#A85F45] group-hover:text-white">
              <FaPhoneAlt className="text-xl" />
            </div>

            <h3 className="mb-3 text-base font-bold text-[#684A3C]">
              Call Us
            </h3>

            <p className="mb-3 text-sm text-[#92796C]">
              We're happy to assist you.
            </p>

            <div className="space-y-3">
              {phones.length > 0 ? (
                phones.map((phone: string, i: number) => (
                  <a
                    key={i}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="block text-sm font-semibold text-[#A85F45] hover:text-[#684A3C]"
                  >
                    {phone}
                  </a>
                ))
              ) : (
                <p className="text-sm text-[#92796C]">Not available</p>
              )}
            </div>

          </div>

          {/* Email */}
          <div className="group rounded-3xl border border-[#EAD7C9] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBE9DC] text-[#A85F45] transition-colors group-hover:bg-[#A85F45] group-hover:text-white">
              <FaEnvelope className="text-xl" />
            </div>

            <h3 className="mb-3 text-base font-bold text-[#684A3C]">
              Email Us
            </h3>

            <p className="mb-3 text-sm text-[#92796C]">
              Send us your queries anytime.
            </p>

            {outlet.email ? (
              <a
                href={`mailto:${outlet.email}`}
                className="break-all text-sm font-semibold text-[#A85F45] hover:text-[#684A3C]"
              >
                {outlet.email}
              </a>
            ) : (
              <p className="text-sm text-[#92796C]">
                Not available
              </p>
            )}

          </div>

          {/* Opening hours */}
          <div className="group rounded-3xl border border-[#EAD7C9] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBE9DC] text-[#A85F45] transition-colors group-hover:bg-[#A85F45] group-hover:text-white">
              <FaCalendarAlt className="text-xl" />
            </div>

            <h3 className="mb-3 text-base font-bold text-[#684A3C]">
              Opening Hours
            </h3>

            <p className="mb-3 text-sm text-[#92796C]">
              Plan your visit with us.
            </p>

            <div className="space-y-2">
              {schedule?.length > 0 ? (
                schedule.map((line: string, i: number) => (
                  <p
                    key={i}
                    className="border-b border-dashed border-[#EAD7C9] pb-2 text-xs leading-5 text-[#80675B] last:border-0"
                  >
                    {line}
                  </p>
                ))
              ) : (
                <p className="text-sm text-[#92796C]">
                  Please contact us for timings.
                </p>
              )}
            </div>

          </div>

        </div>

        {/* Bottom message */}
        <div className="mt-12 text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A85F45]">
            Samrat Sweets
          </p>

          <p className="mt-2 font-serif text-lg text-[#684A3C]">
            Sharing Sweetness Since 1992
          </p>

        </div>

      </div>

    </section>
  );
}
