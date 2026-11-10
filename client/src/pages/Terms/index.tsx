import React from 'react';
import { SEO } from '../../components/common/SEO';
import { ShieldCheck, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <SEO
        title="Terms & Conditions | M Store Kerala"
        description="Terms and conditions for buying new & certified pre-owned iPhones, warranty policies, and device reservations at M Store Kerala."
      />

      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#E50914]" />
          <span>Transparency & Policy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight">
          Terms & Conditions
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-lg mx-auto">
          Clear, honest warranty terms and device purchase conditions for our valued customers across Kerala.
        </p>
      </div>

      <div className="bg-white border border-zinc-200/90 rounded-3xl p-6 sm:p-10 space-y-8 shadow-xs text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            1. Device Authenticity & 40-Point Inspection
          </h2>
          <p>
            All Apple iPhones and accessories listed on M Store are guaranteed genuine. Certified pre-owned devices undergo a comprehensive 40-point hardware & diagnostics check covering True Tone, Face ID / Touch ID, battery health percentage, camera sensors, and microphone/speakers before listing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E50914]" />
            2. Warranty Coverage
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-zinc-600">
            <li>
              <strong className="text-zinc-800">Brand New Sealed Devices:</strong> Covered under Apple’s official 1-Year Limited International/India Warranty, valid at all authorized Apple Service Centers worldwide.
            </li>
            <li>
              <strong className="text-zinc-800">Pre-Owned Devices:</strong> Covered under M Store’s dedicated testing warranty (as specified during invoice generation), covering internal hardware functionality.
            </li>
            <li>
              Physical damage, water liquid damage, unauthorized repairs, or operating system jailbreaks after purchase are not covered under warranty.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-blue-600" />
            3. Reservation & Store Pickup
          </h2>
          <p>
            Devices viewed online can be reserved for same-day showroom inspection across any of our branches (Kootanad, Kecheri, Mattom, Pattambi). Due to high demand for specific battery health brackets and colors, reservations are held for up to 24 hours unless an advance deposit is made.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            4. Pricing & Promotions
          </h2>
          <p>
            All prices listed on the website are in Indian Rupees (INR) and include all applicable taxes. Offers such as complimentary charging adapters or tempered glass screen protectors are subject to promotional stock availability.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">5. Questions & Assistance</h2>
          <p>
            For any clarifications or warranty support, visit our <Link to="/contact" className="text-[#E50914] font-semibold underline">Contact Page</Link> or connect with our customer executive directly on WhatsApp.
          </p>
        </section>
      </div>
    </div>
  );
};
