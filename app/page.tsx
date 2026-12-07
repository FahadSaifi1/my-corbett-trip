import React from "react";
import Link from "next/link";
import Image from "next/image";
import { businessConfig } from "@/content/config";
import { reviews } from "@/content/reviews";
import { teamMembers } from "@/content/team";
import { officialFees } from "@/content/fees";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { LeadForm } from "@/components/modules/LeadForm";
import { ZoneSeasonFilter } from "@/components/modules/ZoneSeasonFilter";
import { DhikalaExplainer } from "@/components/modules/DhikalaExplainer";
import { InteractiveWildlifeTracker } from "@/components/modules/InteractiveWildlifeTracker";
import { FaqAccordion } from "@/components/modules/FaqAccordion";
import { SafeSection } from "@/components/ui/SafeSection";
import { Badge } from "@/components/ui/Badge";
import {
  TopographicContoursIllustration,
  TigerWatermarkIllustration,
  ElephantWatermarkIllustration,
  DeerWatermarkIllustration,
  JungleFoliageWatermark,
  NaturalistExpeditionSeal,
  BotanicalLeafAccent,
  PugmarkWanderTrail,
} from "@/components/illustrations/WildlifeIllustrations";
import {
  IconPugmark,
  IconGypsy,
  IconBinoculars,
  IconRiver,
  IconShieldCheck,
  IconArrowRight,
  IconWhatsApp,
  IconCamera,
  IconPhoneBan,
  IconIdCard,
} from "@/components/ui/CustomIcons";

const HOME_FAQS = [
  {
    question: "Can I book a safari or Dhikala stay for tomorrow?",
    answer:
      "Corbett Tiger Reserve enforces strict same-day online booking cut-offs: 06:30 AM for the morning shift and 04:00 PM for the afternoon shift. Furthermore, high-demand zones like Dhikala and Bijrani typically sell out weeks in advance. For last-minute weekend visits, we often check available slots in Jhirna, Dhela, or outer buffer zones.",
  },
  {
    question: "Are day jeeps allowed inside Dhikala zone?",
    answer:
      "No. Under official CTR regulations, day jeep safaris are strictly prohibited inside Dhikala to protect core wildlife. Day visitors can only access Dhikala via the 16-seater Canter safari. Only visitors with Forest Rest House (FRH) overnight room permits are allowed inside in registered gypsies.",
  },
  {
    question: "What is the new 2026 mobile phone ban inside the reserve?",
    answer:
      "Following Supreme Court directives enforced from 5 February 2026, mobile phones are completely barred during safaris in all CTR core tourism zones. Phones must be left at your lodge or deposited in entry gate lockers. Dedicated digital cameras (DSLR/mirrorless) and binoculars are permitted and encouraged.",
  },
  {
    question: "How does the dual-sided ID verification work at the entry gate?",
    answer:
      "From September 2026, clear front and back scans of government-issued photo ID (Aadhaar, Passport, Voter ID) are required during booking. Gate rangers verify original physical documents before opening the barrier. Any mismatch means entry is denied without refund.",
  },
  {
    question: "How does your pricing work compared to official CTR fees?",
    answer:
      "We practice radical two-column transparency. Government permit fees (₹3,380 Indian / ₹6,680 Foreign), vehicle hire (₹2,700–₹3,000), and guide charges (₹1,000) are paid directly to the reserve and registered operators. We charge a clearly stated concierge planning fee for booking clock coordination, lodge curation, and logistical management.",
  },
  {
    question: "Which railway station and airport are closest to Corbett?",
    answer:
      "Ramnagar Railway Station (RMR) is the main railhead, just 15 minutes from most resorts. Direct trains like the Ranikhet Express run nightly from Old Delhi. The nearest airport is Pantnagar (PGH), approx. 80–85 km (2-hour drive) away.",
  },
  {
    question: "Is Corbett open during the monsoon (July to September)?",
    answer:
      "Yes! While Dhikala, Bijrani, and Garjiya close for habitat regeneration from July to October, Jhirna and Dhela zones remain open year-round (subject to local stream conditions), offering lush green landscapes and fewer crowds.",
  },
  {
    question: "Can children and senior citizens go on safaris?",
    answer:
      "Absolutely. Up to 2 children under 12 can join up to 6 adults in one gypsy. Indian students (12–18 yrs) receive a ₹375 permit discount, and senior citizens (60+) receive a ₹250 permit discount with valid government ID.",
  },
];

const SAFARI_EXPERIENCES = [
  {
    title: "4x4 Open Jeep Safari",
    eyebrow: "All Core & Buffer Zones",
    href: "/jeep-safari",
    image: "/Assets/jeep safari banner.png",
    alt: "Open 4x4 Gypsy Jeep Safari in Jim Corbett National Park",
    badge: "Up to 6 Adults + 2 Kids",
    description:
      "Private CTR-registered 4x4 Gypsies through Bijrani, Jhirna, Dhela, Garjiya, Durga Devi, Pakhro, and Sonanadi with a certified Forest Department guide.",
    bullets: [
      "Morning (6 AM) & Afternoon (2 PM) 4-hour shifts",
      "Official CTR permit: ₹3,380 Indian / ₹6,680 Foreign",
      "Doorstep pickup from your hotel in Ramnagar or Dhikuli",
    ],
    cta: "Explore Jeep Safari",
  },
  {
    title: "Dhikala 16-Seater Canter",
    eyebrow: "Dhikala Grasslands Day Entry",
    href: "/canter-safari",
    image: "/Assets/dhikala night stay banner.png",
    alt: "Dhikala Canter Safari in Corbett Tiger Reserve",
    badge: "Open 15 Nov – 15 Jun",
    description:
      "The only official day-visit mode permitted inside the deep Dhikala Chaur grasslands. Ideal for elephant herds and Ramganga valley tracking.",
    bullets: [
      "Boards from Ramnagar Reception & Dhangarhi Gate",
      "Official fare: ₹1,500 + 18% GST (Indian) per seat",
      "Strict 4-seat government limit per permit transaction",
    ],
    cta: "Explore Canter Safari",
  },
  {
    title: "Dhikala FRH Night Stay Permit",
    eyebrow: "Official Forest Rest Houses",
    href: "/dhikala-night-stay",
    image: "/Assets/dhikala forest lodge experience.png",
    alt: "Dhikala Forest Rest House Permit and Core Gypsy Drives",
    badge: "45-Day Rolling Window",
    description:
      "Government Forest Rest House room permits (Dhikala, Sarpduli, Gairal, Sultan) with a dedicated registered Gypsy stationed inside the core zone.",
    bullets: [
      "Access core tracks before & after day-visitor hours",
      "Exact 10:00 AM IST window coordination on corbettgov.org",
      "Full compliance with 2026 CTR ID & gate protocols",
    ],
    cta: "Dhikala FRH Guide",
  },
  {
    title: "All 8 CTR & Buffer Zones",
    eyebrow: "Zone-by-Zone Permit Support",
    href: "/safari-zones",
    image: "/Assets/safari zones banner.png",
    alt: "All 8 Corbett Tiger Reserve Zones and Buffer Divisions",
    badge: "Year-Round & Monsoon Slots",
    description:
      "Compare gate quotas, tiger corridors, and seasonal openings across Bijrani, Jhirna, Dhela, Garjiya, Durga Devi, and outer Sitabani/Phato buffer sectors.",
    bullets: [
      "Jhirna & Dhela open 365 days (including monsoon)",
      "Sitabani & Phato last-minute slots if core is full",
      "Naturalist advice tailored to your travel month",
    ],
    cta: "Compare All Zones",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-riverstone">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION (Full-Screen Viewport Coverage) */}
        <section className="relative min-h-[calc(100svh-88px)] sm:min-h-[calc(100vh-104px)] flex flex-col justify-center bg-sal-forest text-cream overflow-hidden border-b border-sal-forest/20">
          <div className="absolute inset-0 -z-0">
            <Image
              src="/Assets/homepage tiger banner.png"
              alt="Bengal Tiger in Corbett Tiger Reserve"
              fill
              priority
              className="object-cover object-[75%_center] md:object-center brightness-105 contrast-[1.03]"
              sizes="100vw"
            />
            {/* Clear neutral scrim without green tint: softly dims behind text on the left, keeping the photo eye-catchy and vibrant */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 w-full">
            <div className="max-w-3xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cream/10 border border-cream/20 text-cream/90 text-xs font-mono uppercase tracking-[0.2em] mb-6">
                <IconPugmark size={14} className="text-tiger-ochre" />
                <span>Corbett Tiger Reserve Field Specialist</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-cream leading-[1.12] mb-6">
                The forest opens at dawn. We ensure you are ready.
              </h1>

              <p className="text-cream/80 text-base sm:text-lg leading-relaxed mb-8 font-normal max-w-2xl">
                Registered 4x4 open jeep and 16-seater canter safaris, verified Dhikala Forest Rest House
                permits, and licensed naturalists across all 8 Corbett Tiger Reserve zones.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
                <a
                  href="#lead-planner"
                  className="py-3.5 px-6 bg-tiger-ochre text-white text-xs sm:text-sm uppercase tracking-wider font-semibold text-center hover:bg-[#b5671f] transition-all shadow-md active:scale-[0.99]"
                >
                  Book My Corbett Safari
                </a>
                <a
                  href={`https://wa.me/${businessConfig.whatsapp}?text=Hello%20My%20Corbett%20Trip%2C%20I%20am%20planning%20a%20safari%20and%20would%20like%20zone%20advice.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 bg-transparent border border-cream/30 text-cream text-xs sm:text-sm uppercase tracking-wider font-medium text-center hover:bg-cream/10 transition-all flex items-center justify-center gap-2"
                >
                  <IconWhatsApp size={16} className="text-[#25D366]" />
                  <span>Ask a Local Naturalist</span>
                </a>
              </div>

              {/* Honest Trust Strip: auto-shows only real verified credentials */}
              <div className="pt-6 border-t border-cream/15 flex flex-wrap items-center gap-6 text-xs text-cream/70 font-mono">
                {businessConfig.utdbRegistrationNo && (
                  <div>UTDB Reg: {businessConfig.utdbRegistrationNo}</div>
                )}
                {businessConfig.yearsInBusiness && (
                  <div>{businessConfig.yearsInBusiness} Local Experience</div>
                )}
                <div>Official Permits via corbettgov.org</div>
                <div>Supreme Court 2026 Compliant</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. QUICK PLANNER STRIP */}
        <section className="relative bg-cream border-b border-sal-forest/15 py-3.5 sm:py-4 overflow-hidden">
          <TopographicContoursIllustration color="#1F2A1F" className="opacity-[0.035]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-sal-forest text-cream shrink-0">
                  <IconGypsy size={22} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-sal-forest/60 block">
                    Safari Vehicles
                  </span>
                  <span className="text-xs font-semibold text-sal-forest">
                    CTR-Registered 4x4 Gypsies & Canters
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-sal-forest text-cream shrink-0">
                  <IconBinoculars size={22} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-sal-forest/60 block">
                    Authorised Guides
                  </span>
                  <span className="text-xs font-semibold text-sal-forest">
                    Forest Dept. Certified Naturalists
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-sal-forest text-cream shrink-0">
                  <IconRiver size={22} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-sal-forest/60 block">
                    Permit Accountability
                  </span>
                  <span className="text-xs font-semibold text-sal-forest">
                    Official CTR Permits in Your Name
                  </span>
                </div>
              </div>

              <div>
                <a
                  href="#lead-planner"
                  className="w-full py-2.5 px-4 bg-sal-forest text-cream text-xs uppercase tracking-wider font-medium text-center hover:bg-sal-forest/90 transition-all block"
                >
                  Check Safari Availability →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE ZONE NAVIGATOR ("Which zone for your dates?") */}
        <section className="relative pt-6 pb-8 sm:pt-8 sm:pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Rich Topographic Surveyor Elevation Contours */}
          <TopographicContoursIllustration color="#C8782A" className="opacity-20" />
          
          {/* Left Margin Elephant Family Watermark */}
          <ElephantWatermarkIllustration
            className="absolute -left-12 -bottom-6 opacity-25 hidden xl:block"
            color="#C8782A"
            size={360}
          />

          {/* Right Margin Spotted Deer Stag Watermark */}
          <DeerWatermarkIllustration
            className="absolute -right-8 -top-4 opacity-25 hidden xl:block"
            color="#C8782A"
            size={240}
          />

          {/* Corner Jungle Foliage Branches */}
          <JungleFoliageWatermark side="left" className="absolute -left-8 -top-8 opacity-25 hidden md:block" color="#1F2A1F" size={200} />
          <JungleFoliageWatermark side="right" className="absolute -right-8 -bottom-8 opacity-25 hidden md:block" color="#1F2A1F" size={200} />

          <div className="relative z-10">
            <ZoneSeasonFilter />
          </div>
        </section>

        {/* Illustrated Tiger Pugmark Wander Trail */}
        <PugmarkWanderTrail color="#C8782A" className="my-0" />

        {/* 4. CORE CORBETT SAFARI EXPERIENCES (Safari-only offerings) */}
        <section className="relative py-6 sm:py-10 bg-gradient-to-b from-cream via-cream/80 to-cream border-y border-sal-forest/15 overflow-hidden">
          <TopographicContoursIllustration color="#C8782A" className="opacity-20" />
          <TigerWatermarkIllustration
            className="absolute -right-16 -bottom-12 opacity-25 hidden md:block"
            color="#C8782A"
            size={400}
          />
          <ElephantWatermarkIllustration
            className="absolute -left-14 -bottom-8 opacity-20 hidden xl:block"
            color="#C8782A"
            size={340}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-3 border-b border-sal-forest/15">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <BotanicalLeafAccent size={22} color="#C8782A" />
                  <span className="text-xs font-mono uppercase tracking-[0.25em] text-tiger-ochre font-bold">
                    Safari Operations Only
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sal-forest">
                  Corbett Safari & Permit Services
                </h2>
                <p className="text-xs sm:text-sm text-sal-forest/80 mt-1 max-w-xl">
                  We specialize exclusively in Jim Corbett jungle safaris — official CTR permit booking, registered 4x4 Gypsy hiring, Canter seats, and Dhikala Forest Rest House slots.
                </p>
              </div>
              <Link
                href="/safari-zones"
                className="inline-flex items-center gap-2 py-2.5 px-4 bg-sal-forest hover:bg-tiger-ochre text-cream text-xs font-medium uppercase tracking-wider transition-colors shadow-xs"
              >
                <span>Compare All 8 Safari Zones</span>
                <IconArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SAFARI_EXPERIENCES.map((safari) => (
                <article
                  key={safari.href}
                  className="bg-white border border-sal-forest/15 flex flex-col justify-between overflow-hidden group hover:border-sal-forest hover:shadow-md transition-all"
                >
                  <div>
                    <Link href={safari.href} className="relative block aspect-[16/9] overflow-hidden bg-sal-forest">
                      <Image
                        src={safari.image}
                        alt={safari.alt}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <Badge variant="ochre">{safari.badge}</Badge>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 text-cream">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-tiger-ochre block">
                          {safari.eyebrow}
                        </span>
                        <h3 className="font-serif text-2xl font-bold text-cream mt-0.5">
                          {safari.title}
                        </h3>
                      </div>
                    </Link>

                    <div className="p-5 sm:p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-sal-forest/80 leading-relaxed">
                        {safari.description}
                      </p>

                      <ul className="space-y-2 text-xs text-sal-forest/85 border-t border-sal-forest/10 pt-4">
                        {safari.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-tiger-ochre font-bold shrink-0">✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-3">
                    <Link
                      href={safari.href}
                      className="flex-1 py-2.5 px-4 bg-sal-forest text-cream text-xs uppercase tracking-wider font-medium text-center hover:bg-sal-forest/90 transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <span>{safari.cta}</span>
                      <IconArrowRight size={14} />
                    </Link>
                    <a
                      href={`https://wa.me/${businessConfig.whatsapp}?text=${encodeURIComponent(
                        `Hello My Corbett Trip, I would like to check availability for ${safari.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3.5 border border-sal-forest/20 text-sal-forest hover:border-sal-forest text-xs uppercase tracking-wider font-medium inline-flex items-center gap-1.5 transition-colors"
                      aria-label={`WhatsApp about ${safari.title}`}
                    >
                      <IconWhatsApp size={15} className="text-[#25D366]" />
                      <span className="hidden sm:inline">Enquire</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trail separator leading to Wildlife Tracker */}
        <PugmarkWanderTrail color="#C8782A" className="my-0" />

        {/* 5. INTERACTIVE CORBETT BIG 5 WILDLIFE RADAR */}
        <section className="relative py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
          <TopographicContoursIllustration color="#C8782A" className="opacity-20" />
          <TigerWatermarkIllustration
            className="absolute -left-16 -bottom-6 opacity-20 hidden lg:block"
            color="#C8782A"
            size={360}
          />
          <JungleFoliageWatermark side="right" className="absolute -right-8 -top-6 opacity-20 hidden md:block" color="#1F2A1F" size={200} />
          <div className="relative z-10">
            <InteractiveWildlifeTracker />
          </div>
        </section>

        {/* Trail separator */}
        <PugmarkWanderTrail color="#C8782A" className="my-0" />

        {/* 6. TRANSPARENT PRICING EXPLAINER: CTR Fees vs Concierge Fee */}
        <section className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-cream border border-sal-forest/20 p-5 sm:p-7 overflow-hidden shadow-xs">
            <TopographicContoursIllustration color="#C8782A" className="opacity-20" />

            <div className="relative z-10 max-w-3xl mb-5">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-tiger-ochre block mb-1">
                Zero Hidden Charges
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sal-forest mb-3">
                How We Price: Transparent Two-Column Billing
              </h2>
              <p className="text-xs sm:text-sm text-sal-forest/80 leading-relaxed">
                Most online safari portals disguise permit markups or omit vehicle hiring and guide
                charges until check-in. At My Corbett Trip, we separate official government fees from
                our concierge coordination fee.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Column 1: Government Statutory Fees */}
              <div className="bg-white border border-sal-forest/15 p-6 relative overflow-hidden">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sal-forest/70 mb-2">
                  <IconShieldCheck size={16} className="text-sal-forest" />
                  <span>Column 1: What You Pay Official CTR</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-sal-forest mb-4">
                  Official Statutory Charges
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-sal-forest/80">
                  <li className="flex items-start justify-between pb-2 border-b border-sal-forest/10">
                    <span>Day Jeep Safari Permit (Indian):</span>
                    <span className="font-mono font-semibold">₹3,380 / jeep</span>
                  </li>
                  <li className="flex items-start justify-between pb-2 border-b border-sal-forest/10">
                    <span>Day Jeep Safari Permit (Foreign):</span>
                    <span className="font-mono font-semibold">₹6,680 / jeep</span>
                  </li>
                  <li className="flex items-start justify-between pb-2 border-b border-sal-forest/10">
                    <span>Registered 4x4 Gypsy Hiring:</span>
                    <span className="font-mono font-semibold">₹2,700 – ₹3,000</span>
                  </li>
                  <li className="flex items-start justify-between pb-2 border-b border-sal-forest/10">
                    <span>Mandatory Nature Guide Fee:</span>
                    <span className="font-mono font-semibold">₹1,000 / shift</span>
                  </li>
                  <li className="flex items-start justify-between">
                    <span>Dhikala Canter Seat:</span>
                    <span className="font-mono font-semibold">₹1,500 + 18% GST</span>
                  </li>
                </ul>
                <p className="text-[11px] text-sal-forest/60 font-mono mt-4">
                  {officialFees.disclaimer}
                </p>
              </div>

              {/* Column 2: What You Pay Us */}
              <div className="bg-sal-forest text-cream p-6 relative overflow-hidden">
                {/* Subtle Tiger silhouette watermark & seal */}
                <TigerWatermarkIllustration
                  className="absolute -right-4 -bottom-6 opacity-30"
                  color="#C8782A"
                  size={240}
                />
                <NaturalistExpeditionSeal
                  size={76}
                  variant="ochre"
                  className="absolute top-4 right-4 opacity-50 hidden sm:block"
                />

                <div className="relative z-10 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-tiger-ochre mb-2">
                  <IconPugmark size={16} />
                  <span>Column 2: What You Pay My Corbett Trip</span>
                </div>
                <h3 className="relative z-10 font-serif text-xl font-bold text-cream mb-4">
                  Our Curation & Concierge Fee
                </h3>
                <ul className="relative z-10 space-y-3 text-xs sm:text-sm text-cream/85">
                  <li className="flex items-start gap-2">
                    <span className="text-tiger-ochre">✓</span>
                    <span>Permit Clock Monitoring: We track the exact second rolling windows open.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-tiger-ochre">✓</span>
                    <span>Photo ID Pre-Verification: Dual-side formatting to eliminate gate rejection.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-tiger-ochre">✓</span>
                    <span>Top-Tier Naturalists: Handpicked guides who know predator territories.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-tiger-ochre">✓</span>
                    <span>Doorstep Gypsy Pickup: Registered Gypsies pick you up directly from your hotel in Ramnagar or Dhikuli.</span>
                  </li>
                </ul>
                <div className="relative z-10 mt-6 pt-4 border-t border-cream/15">
                  <Link
                    href="/safari-cost"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-tiger-ochre hover:text-white transition-colors"
                  >
                    <span>Use Interactive Cost Calculator</span>
                    <IconArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trail separator */}
        <PugmarkWanderTrail color="#C8782A" className="my-0" />

        {/* 6. DHIKALA NIGHT-STAY FEATURE */}
        <section className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DhikalaExplainer />
        </section>

        {/* 7. THE TEAM (Honesty rule: SafeSection auto-hides until real bios exist) */}
        <SafeSection data={teamMembers}>
          {(members) => (
            <section className="py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-6">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-tiger-ochre block mb-1">
                  Local Roots
                </span>
                <h2 className="font-serif text-3xl font-bold text-sal-forest">
                  Meet the Naturalists
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {members.map((member) => (
                  <div key={member.id} className="bg-cream border border-sal-forest/15 p-5">
                    <h3 className="font-serif text-lg font-bold text-sal-forest">{member.name}</h3>
                    <p className="text-xs text-tiger-ochre">{member.role}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </SafeSection>

        {/* 9. REVIEWS (Honesty rule: SafeSection auto-hides until real reviews added) */}
        <SafeSection data={reviews}>
          {(reviewList) => (
            <section className="py-6 sm:py-8 bg-cream border-y border-sal-forest/15">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-6">
                  <h2 className="font-serif text-3xl font-bold text-sal-forest">
                    Guest Field Logbook
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {reviewList.map((rev) => (
                    <div key={rev.id} className="bg-white border border-sal-forest/15 p-5">
                      <p className="text-xs text-sal-forest/80 italic mb-3">&quot;{rev.comment}&quot;</p>
                      <p className="text-xs font-semibold text-sal-forest">{rev.author}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </SafeSection>

        {/* 10. KNOW BEFORE YOU GO: 2026 Core Rules Strip */}
        <section className="relative py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
          <TopographicContoursIllustration color="#C8782A" className="opacity-15" />
          <DeerWatermarkIllustration
            className="absolute -right-8 -bottom-6 opacity-20 hidden lg:block"
            color="#C8782A"
            size={240}
          />
          <JungleFoliageWatermark side="left" className="absolute -left-8 -top-8 opacity-20 hidden md:block" color="#1F2A1F" size={200} />

          <div className="relative z-10 mb-6 text-center max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-tiger-ochre block mb-1">
              Important Directives
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sal-forest mb-3">
              Know Before You Enter Corbett (2026 Mandates)
            </h2>
            <p className="text-xs sm:text-sm text-sal-forest/80">
              Corbett Tiger Reserve strictly enforces wildlife conservation laws. Here are the 3
              most critical regulations to observe:
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Rule 1: Mobile Ban */}
            <div className="relative bg-cream border border-sal-forest/15 p-6 flex flex-col justify-between overflow-hidden group hover:border-sal-forest transition-colors">
              <BotanicalLeafAccent
                size={36}
                color="#C8782A"
                className="absolute -top-1 -right-1 opacity-20 group-hover:opacity-40 transition-opacity"
              />
              <div>
                <div className="w-12 h-12 bg-tiger-ochre/15 text-tiger-ochre flex items-center justify-center mb-4">
                  <IconPhoneBan size={24} />
                </div>
                <Badge variant="ochre" className="mb-2">
                  Supreme Court Directive
                </Badge>
                <h3 className="font-serif text-xl font-bold text-sal-forest mb-2">
                  Zero Mobile Phones Inside
                </h3>
                <p className="text-xs text-sal-forest/80 leading-relaxed">
                  Enforced since 5 Feb 2026. Mobile phones are strictly prohibited in core tourism
                  zones to eliminate noise and reckless selfies. Leave phones at your hotel.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-sal-forest/10 flex items-center gap-1.5 text-xs font-mono text-sal-forest/70">
                <IconCamera size={14} className="text-tiger-ochre" />
                <span>Dedicated DSLRs & lenses permitted</span>
              </div>
            </div>

            {/* Rule 2: Dual ID check */}
            <div className="relative bg-cream border border-sal-forest/15 p-6 flex flex-col justify-between overflow-hidden group hover:border-sal-forest transition-colors">
              <BotanicalLeafAccent
                size={36}
                color="#C8782A"
                className="absolute -top-1 -right-1 opacity-20 group-hover:opacity-40 transition-opacity"
              />
              <div>
                <div className="w-12 h-12 bg-sal-forest/10 text-sal-forest flex items-center justify-center mb-4">
                  <IconIdCard size={24} />
                </div>
                <Badge variant="forest" className="mb-2">
                  Enforced Sep 2026
                </Badge>
                <h3 className="font-serif text-xl font-bold text-sal-forest mb-2">
                  Dual-Sided Photo ID Verification
                </h3>
                <p className="text-xs text-sal-forest/80 leading-relaxed">
                  Front and back scans are uploaded at booking. Original physical IDs must be
                  presented at the gate. Any typo or mismatch results in denied entry.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-sal-forest/10 text-xs font-mono text-sal-forest/70">
                Carry original Aadhaar / Passport / Voter ID
              </div>
            </div>

            {/* Rule 3: Zero Plastic */}
            <div className="relative bg-cream border border-sal-forest/15 p-6 flex flex-col justify-between overflow-hidden group hover:border-sal-forest transition-colors">
              <BotanicalLeafAccent
                size={36}
                color="#C8782A"
                className="absolute -top-1 -right-1 opacity-20 group-hover:opacity-40 transition-opacity"
              />
              <div>
                <div className="w-12 h-12 bg-mist/40 text-sal-forest flex items-center justify-center mb-4">
                  <IconShieldCheck size={24} />
                </div>
                <Badge variant="mist" className="mb-2">
                  Wildlife Act 1972
                </Badge>
                <h3 className="font-serif text-xl font-bold text-sal-forest mb-2">
                  Zero-Plastic & Forest Sanctions
                </h3>
                <p className="text-xs text-sal-forest/80 leading-relaxed">
                  Corbett is a zero-single-use-plastic zone. ₹500 spot fines for littering or
                  spitting. Stepping down from your gypsy inside the forest is illegal.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-sal-forest/10 text-xs font-mono text-sal-forest/70">
                Use reusable stainless steel bottles
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link
              href="/safari-rules"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-medium text-sal-forest hover:text-tiger-ochre transition-colors"
            >
              <span>Read Full 2026 Visitor Rules & Penalties</span>
              <IconArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* 11. FAQ SECTION */}
        <section className="relative py-8 sm:py-12 bg-cream/40 border-y border-sal-forest/15 overflow-hidden">
          <TopographicContoursIllustration color="#C8782A" className="opacity-20" />
          <ElephantWatermarkIllustration
            className="absolute -right-12 -bottom-6 opacity-20 hidden lg:block"
            color="#C8782A"
            size={360}
          />
          <JungleFoliageWatermark side="left" className="absolute -left-8 -top-8 opacity-20 hidden md:block" color="#1F2A1F" size={220} />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </section>

        {/* Trail leading to final expedition planner */}
        <PugmarkWanderTrail color="#C8782A" className="my-0" />

        {/* 12. FINAL CTA WITH LEAD FORM (Illustrated Explorer's Pavilion) */}
        <section className="py-8 sm:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-b from-cream via-cream/95 to-cream border border-sal-forest/25 p-6 sm:p-8 shadow-md overflow-hidden">
            {/* Background illustrations with rich visibility */}
            <TopographicContoursIllustration color="#C8782A" className="opacity-20" />
            <TigerWatermarkIllustration
              className="absolute -right-16 -bottom-10 opacity-25 hidden sm:block"
              color="#C8782A"
              size={400}
            />

            <div className="relative z-10">
              <div className="text-center mb-6 max-w-2xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <BotanicalLeafAccent size={24} color="#C8782A" direction="left" />
                  <span className="text-xs font-mono uppercase tracking-[0.25em] text-tiger-ochre font-semibold">
                    Reserve Your Safari Shift
                  </span>
                  <BotanicalLeafAccent size={24} color="#C8782A" direction="right" />
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-sal-forest mb-4">
                  Book Your Corbett Jungle Safari
                </h2>
                <p className="text-xs sm:text-base text-sal-forest/80 leading-relaxed">
                  Tell us your preferred safari zone, month, and group size. Our local naturalists will
                  verify official CTR permit availability and reply within 15 minutes.
                </p>
              </div>

              <LeadForm sourceSlug="homepage-final-cta" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}
