import React from 'react';
import { SEO } from '../../components/common/SEO';
import { ShieldCheck, Lock, Eye, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <SEO
        title="Privacy Policy | M Store Kerala"
        description="Read the Privacy Policy of M Store Kerala regarding customer data, device inspection details, and online communications."
      />

      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#E50914]" />
          <span>Privacy & Customer Trust</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-lg mx-auto">
          Last updated: November 2026. How M Store collects, handles, and protects customer inquiry information.
        </p>
      </div>

      <div className="bg-white border border-zinc-200/90 rounded-3xl p-6 sm:p-10 space-y-8 shadow-xs text-sm text-zinc-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#E50914]" />
            1. Information We Collect
          </h2>
          <p>
            At M Store Kerala, we value your privacy. We only collect basic contact information (such as your name, WhatsApp phone number, and specific model interests) when you initiate an inquiry via WhatsApp, call our showrooms, or submit our contact form.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-600" />
            2. How We Use Your Information
          </h2>
          <p>
            Your details are used strictly to:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-zinc-600">
            <li>Provide real-time device availability, live photos, and diagnostic reports.</li>
            <li>Coordinate in-store visits or express doorstep deliveries within Kerala.</li>
            <li>Offer after-sales support and assist with warranty claims.</li>
          </ul>
          <p>
            We do not sell, rent, or trade your personal information to third-party advertisers or telemarketers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" />
            3. Device Security & Data Wipe Guarantee
          </h2>
          <p>
            For all trade-in and pre-owned devices handled at M Store showrooms (Kootanad, Kecheri, Mattom, Pattambi), our technicians ensure all previous data is 100% permanently wiped and factory reset using certified Apple security procedures before any device is tested and offered for resale.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-zinc-900">4. Contact Us About Your Privacy</h2>
          <p>
            If you have questions about how your data is handled or wish to have your contact details removed from our records, please reach out via our <Link to="/contact" className="text-[#E50914] font-semibold underline">Contact Page</Link> or WhatsApp our team.
          </p>
        </section>
      </div>
    </div>
  );
};
