'use client';

import { useState } from 'react';
import Link from 'next/link';

type ServiceItem = {
  id: string;
  tag: string;
  title: string;
  estimate: string;
  turnaround: string;
  summary: string;
  renderingSteps: string[];
  note: string;
};

const SHOP = {
  name: "St. Pete's Tires",
  street: '3420 4th St N',
  cityStateZip: 'St. Petersburg, FL 33704',
  phoneDisplay: '(727) 555-0194',
  phoneHref: 'tel:+17275550194',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=3420+4th+St+N%2C+St.+Petersburg%2C+FL+33704',
  hoursShort: 'Mon–Fri 8:00–5:30 · Sat 8:00–2:00',
  hoursLines: [
    'Mon–Fri: 8:00 AM – 5:30 PM',
    'Saturday: 8:00 AM – 2:00 PM',
    'Sunday: Closed',
  ],
};

const COPYRIGHT_YEAR = 2026;
const WORKSHOP_IMAGE = '/workshop.jpg';
const MAP_IMAGE = '/map-preview.jpg';

const SERVICES: ServiceItem[] = [
  {
    id: 'bay-fitment',
    tag: 'Bay Fitment',
    title: 'Wheel & Tire Bay Service',
    estimate: '$25 – $95',
    turnaround: '25 – 60 min',
    summary:
      'Hands-on wheel and tire work in our St. Petersburg bay, with clear inspection before any work begins and honest estimates up front.',
    renderingSteps: [
      'Wheel off & bead inspection',
      'Inner & outer condition check',
      'Service execution & seal/balance',
      'Final pressure & lug torque check',
    ],
    note: 'Final estimate depends on tire size, wheel type, and exact bay work needed.',
  },
  {
    id: 'pressure-tread',
    tag: 'Tread & Air',
    title: 'Tread, Valve & Pressure Care',
    estimate: '$20 – $65',
    turnaround: '20 – 45 min',
    summary:
      'Practical tread depth checks, valve stem service, and pressure calibration for everyday driving around St. Petersburg.',
    renderingSteps: [
      'Tread depth & wear pattern check',
      'Valve stem & air seal inspection',
      'Cold pressure calibration',
      'Final road-ready check',
    ],
    note: 'Covers routine pressure, tread checks, and valve service during shop hours.',
  },
  {
    id: 'bay-check',
    tag: 'Bay Check',
    title: 'Walk-In Tire & Wheel Check',
    estimate: '$20 – $40',
    turnaround: '20 – 30 min',
    summary:
      'Bring your vehicle or tire in for a straightforward look at wear, air retention, and what makes practical sense next.',
    renderingSteps: [
      'Sidewall & tread walk-around',
      'Rim & bead seat look-over',
      'Plain repair vs. replace talk',
      'Clear next-step estimate',
    ],
    note: 'Call ahead with your sidewall size if you want to check bay availability first.',
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const total = SERVICES.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const activeService = SERVICES[safeIndex];
  const prevIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const wheelSlots = [
    { index: prevIndex, position: 'left' as const },
    { index: safeIndex, position: 'center' as const },
    { index: nextIndex, position: 'right' as const },
  ];

  const navBtnClass =
    'border border-[#D4AF37]/50 bg-[#15171B] px-4 py-2 text-xs font-bold tracking-wider uppercase text-[#E6C76E] transition hover:-translate-y-0.5 hover:border-[#F3D98B] hover:text-white';

  const centerCardClass =
    'group flex flex-col justify-between border-2 border-[#D4AF37] bg-gradient-to-b from-[#262B34] via-[#1D2027] to-[#16181D] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(212,175,55,0.16)] sm:p-7 lg:col-span-6';

  const sideCardClass =
    'group flex flex-col justify-between border border-[#D4AF37]/30 bg-[#16181D] p-5 opacity-85 transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37] hover:opacity-100 lg:col-span-3';

  return (
    <div className="min-h-screen bg-[#15171A] px-4 py-6 text-[#D8D4CC] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl border-2 border-[#D4AF37]/65 bg-[#191C21] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/35 bg-[#141619] px-5 py-3 text-xs tracking-[0.14em] uppercase sm:px-8">
          <div className="flex items-center gap-3 font-bold text-[#E6C76E]">
            <span className="h-2.5 w-2.5 rotate-45 border border-[#F3D98B] bg-[#D4AF37]" />
            <span>
              {SHOP.name} · {SHOP.street}, {SHOP.cityStateZip}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[#B8B3A8]">
            <span className="border border-[#D4AF37]/25 bg-[#1D2026] px-2.5 py-1 text-[11px] font-semibold text-[#D8D4CC]">
              {SHOP.hoursShort}
            </span>
            <a
              href={SHOP.phoneHref}
              className="border border-[#D4AF37]/50 bg-[#22262E] px-3 py-1 font-bold text-white transition hover:border-[#F3D98B] hover:text-[#E6C76E]"
            >
              {SHOP.phoneDisplay}
            </a>
          </div>
        </div>

        <header className="border-b-2 border-[#D4AF37]/40 bg-[#1B1E24] px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-3 border border-[#D4AF37]/35 bg-[#15171B] px-3.5 py-2 transition hover:border-[#D4AF37]"
            >
              <span className="h-2.5 w-2.5 rotate-45 bg-gradient-to-tr from-[#9E7B2F] to-[#F3D98B]" />
              <span className="text-base font-bold tracking-tight text-white sm:text-lg">
                {SHOP.name}
              </span>
            </Link>

            <nav className="flex flex-wrap items-center gap-2.5 text-xs font-bold tracking-[0.14em] uppercase">
              <Link
                href="#breakdown"
                className="border border-[#D4AF37]/30 bg-[#16181D] px-3.5 py-2 text-[#C7C2B8] transition hover:border-[#D4AF37] hover:text-[#E6C76E]"
              >
                Breakdown Guide
              </Link>
              <Link
                href="#services"
                className="border border-[#D4AF37]/30 bg-[#16181D] px-3.5 py-2 text-[#C7C2B8] transition hover:border-[#D4AF37] hover:text-[#E6C76E]"
              >
                Service