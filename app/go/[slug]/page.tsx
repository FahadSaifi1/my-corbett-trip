import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { businessConfig } from "@/content/config";
import { officialFees } from "@/content/fees";
import { LeadForm } from "@/components/modules/LeadForm";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import {
  IconWhatsApp,
  IconShieldCheck,
  IconCheck,
  IconPhone,
  IconPugmark,
} from "@/components/ui/CustomIcons";

// Meta Ad landing pages configuration (Safari-Only Operations)
const AD_CAMPAIGNS: Record<
  string,
  {
    title: string;
    subline: string;
    highlights: string[];
    defaultInterest: string;
    defaultZone?: string;
    heroBadge: string;
  }
> = {
  "jeep-safari": {
    title: "Jim Corbett 4x4 Open Jeep Safari Permits",
    subline:
      "Private CTR-registered 4x4 Gypsies across Bijrani, Jhirna, Dhela, Garjiya, and Durga Devi with certified naturalists and official permits in your name.",
    highlights: [
      "Private 4x4 Gypsy (max 6 adults + 2 children under 12; never shared).",
      "Official CTR permits issued directly in your name via corbettgov.org.",
      "Certified Forest Department nature guide assigned for your drive.",
      "Doorstep Gypsy pickup & drop at your hotel in Ramnagar or Dhikuli.",
    ],
    defaultInterest: "Day Jeep Safari",
    heroBadge: "Official CTR Permits",
  },
  "corbett-weekend": {
    title: "Corbett Weekend Jeep Safaris: Morning & Afternoon Shifts",
    subline:
      "Pre-booked 4x4 open Gypsy safari permits for weekend dates across Bijrani, Jhirna, Dhela, Garjiya, or Buffer zones.",
    highlights: [
      "Morning (6:00 AM) and Afternoon (1:30 PM) safari shifts coordinated.",
      "Official CTR permits processed directly in your name via corbettgov.org.",
      "Registered 4x4 Gypsy and certified tracking naturalist included.",
      "Doorstep pickup & drop from your hotel in Ramnagar or Dhikuli.",
    ],
    defaultInterest: "Day Jeep Safari",
    heroBadge: "Weekend Slot Priority",
  },
  "dhikala-night-stay": {
    title: "Dhikala Forest Rest House Permits: Deep Inside Corbett Core",
    subline:
      "Overnight official Forest Rest House (FRH) permit coordination on the Dhikala Chaur with a dedicated Gypsy inside the core zone.",
    highlights: [
      "Official CTR permits inside core at Dhikala, Sarpduli, Gairal, or Sultan FRH.",
      "Dedicated Gypsy and registered driver stationed with you inside the reserve.",
      "Honest 45-day rolling booking window management for Indian citizens.",
      "100% compliant with Supreme Court 2026 phone rules and gate ID protocols.",
    ],
    defaultInterest: "Dhikala FRH Night Stay",
    defaultZone: "Dhikala Zone",
    heroBadge: "Strictly Limited FRH Quota",
  },
  "canter-safari": {
    title: "Dhikala 16-Seater Open Canter Safari",
    subline:
      "The only official day-visit safari permitted inside Dhikala grasslands. Boards from Ramnagar Reception or Dhangarhi Gate.",
    highlights: [
      "5-hour deep core drive across Patli Dun valley & Dhikala Chaur.",
      "Official CTR seat reservation (₹1,500 + 18% GST for Indian citizens).",
      "Guided by Forest Department naturalists along the Ramganga river.",
      "Clear gate reporting & dual-ID pre-verification support.",
    ],
    defaultInterest: "Dhikala Canter Safari",
    defaultZone: "Dhikala Zone",
    heroBadge: "Dhikala Core Day Entry",
  },
  "family-safari": {
    title: "Private Family Jeep Safaris in Jim Corbett",
    subline:
      "Safe, comfortable private 4x4 Gypsy safaris paced for children and senior citizens, with Student and Senior Citizen CTR permit concessions applied.",
    highlights: [
      "Private 4x4 Gypsy reserved exclusively for your family.",
      "Calm southern zones like Dhela & Jhirna ideal for kids & elders.",
      "Student (12–18 yrs) and Senior Citizen official permit concessions applied.",
      "Direct pickup & drop from your hotel gate in Ramnagar or Dhikuli.",
    ],
    defaultInterest: "Day Jeep Safari",
    defaultZone: "Dhela Zone",
    heroBadge: "Private Family Gypsy",
  },
};

export async function generateStaticParams() {
  return Object.keys(AD_CAMPAIGNS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaign = AD_CAMPAIGNS[slug];
  if (!campaign) {
    return { title: "Ad Campaign | My Corbett Trip", robots: { index: false, follow: false } };
  }

  return {
    title: `${campaign.title} | My Corbett Trip`,
    description: campaign.subline,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function AdLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campaign = AD_CAMPAIGNS[slug];

  if (!campaign) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-riverstone">
      {/* DISTRACTION-FREE AD HEADER (No standard navbar; only wordmark + WhatsApp) */}
      <header className="sticky top-0 z-50 bg-cream border-b border-sal-forest/15 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" aria-label="My Corbett Trip Home">
          <Image
            src="/Assets/logo my corbett trip.png"
            alt="My Corbett Trip"
            width={280}
            height={92}
            className="h-9 sm:h-11 w-auto object-contain"
            priority
          />
        </Link>

        <a
          href={`https://wa.me/${businessConfig.whatsapp}?text=${encodeURIComponent(
            `Hello My Corbett Trip, I clicked your ad for ${campaign.title} and want to check available dates.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-2 px-3.5 bg-[#25D366] text-white text-xs uppercase tracking-wider font-semibold rounded shadow-sm hover:opacity-90 transition-opacity"
        >
          <IconWhatsApp size={16} />
          <span className="hidden sm:inline">WhatsApp Fast Reply</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </header>

      {/* Advisory Bar */}
      <div className="bg-sal-forest text-cream text-[11px] sm:text-xs py-1.5 px-4 text-center">
        <span>
          Independent private travel company • Permits issued in traveller&apos;s name via{" "}
          <strong>corbettgov.org</strong>
        </span>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Focused Copy & Highlights (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-tiger-ochre/15 text-[#9B5614] border border-tiger-ochre/30 text-xs font-mono uppercase tracking-wider mb-3">
                <IconPugmark size={13} />
                <span>{campaign.heroBadge}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-sal-forest leading-[1.15] mb-4">
                {campaign.title}
              </h1>

              <p className="text-sm sm:text-base text-sal-forest/80 leading-relaxed">
                {campaign.subline}
              </p>
            </div>

            {/* Key Inclusions Bullet Box */}
            <div className="bg-cream border border-sal-forest/15 p-5 sm:p-6 space-y-3">
              <h3 className="font-serif text-lg font-bold text-sal-forest uppercase tracking-wide text-xs">
                Safari Highlights & Inclusions
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-sal-forest/85">
                {campaign.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#25D366] font-bold shrink-0 mt-0.5">
                      <IconCheck size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Transparent Government Fee Disclaimer */}
            <div className="bg-white border border-sal-forest/15 p-4 sm:p-5 text-xs text-sal-forest/80 space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-sal-forest">
                <IconShieldCheck size={15} className="text-tiger-ochre" />
                <span>Official CTR Permit Accountability</span>
              </div>
              <p className="leading-relaxed">
                Day jeep permits (₹3,380 Indian / ₹6,680 Foreign) and Dhikala canter seats (₹1,500 + GST)
                are issued directly by the Corbett Tiger Reserve administration in the traveller&apos;s name.
                Permits are subject to CTR quota availability.
              </p>
              <p className="text-[11px] font-mono text-sal-forest/60">
                {officialFees.disclaimer}
              </p>
            </div>

            {/* Call Assurance */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-sal-forest/5 border border-sal-forest/10 text-xs">
              <div>
                <span className="font-semibold text-sal-forest block">Have questions right now?</span>
                <span className="text-sal-forest/70">{businessConfig.callbackPromise}</span>
              </div>
              <a
                href={`tel:${businessConfig.phone}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sal-forest hover:text-tiger-ochre"
              >
                <IconPhone size={14} />
                <span>Call {businessConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Lead Form (Form above the fold on mobile) (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-20">
              <LeadForm
                initialInterest={campaign.defaultInterest}
                initialZone={campaign.defaultZone}
                sourceSlug={`ad-${slug}`}
                compact={true}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Simplified Ad Landing Footer with Mandatory Disclaimers */}
      <footer className="bg-sal-forest text-cream py-8 px-4 sm:px-8 border-t border-cream/10 text-xs text-center mt-12 pb-24 sm:pb-8">
        <div className="max-w-4xl mx-auto space-y-3">
          <p className="text-cream/80 leading-relaxed">
            {businessConfig.officialPermitDisclaimer}
          </p>
          <p className="text-cream/60">
            © 2026 {businessConfig.name} • {businessConfig.address} • Phone:{" "}
            {businessConfig.phoneDisplay}
          </p>
        </div>
      </footer>

      <MobileStickyBar safariName={campaign.title} />
    </div>
  );
}
