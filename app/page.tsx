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
                Service Wheel
              </Link>
              <Link
                href="#contact"
                className="border border-[#D4AF37]/30 bg-[#16181D] px-3.5 py-2 text-[#C7C2B8] transition hover:border-[#D4AF37] hover:text-[#E6C76E]"
              >
                Contact
              </Link>
              <a
                href={SHOP.phoneHref}
                className="border border-[#D4AF37] bg-gradient-to-b from-[#E6C76E] to-[#B8923A] px-4 py-2 text-[#141619] transition hover:brightness-110"
              >
                Call Bay
              </a>
            </nav>
          </div>
        </header>

        <section className="border-b-2 border-[#D4AF37]/40 bg-[#191C21] p-5 sm:p-8">
          <div className="flex flex-col justify-between border border-[#D4AF37]/45 bg-gradient-to-b from-[#22262E] via-[#1B1E24] to-[#16181C] p-6 sm:p-10">
            <div className="max-w-4xl space-y-5">
              <div className="inline-block border border-[#D4AF37]/50 bg-[#15171B] px-3.5 py-1.5 text-xs font-bold tracking-[0.22em] uppercase text-[#E6C76E]">
                St. Petersburg, Florida · {SHOP.street}
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Grounded tire craft for{' '}
                <span className="bg-gradient-to-r from-[#F3D98B] via-[#D4AF37] to-[#A98432] bg-clip-text text-transparent">
                  everyday St. Pete miles.
                </span>
              </h1>

              <p className="max-w-3xl text-sm leading-relaxed text-[#C7C2B8] sm:text-lg sm:leading-relaxed">
                Between <strong className="font-semibold text-white">Tampa Bay</strong> and{' '}
                <strong className="font-semibold text-white">Boca Ciega Bay</strong>, tires take
                constant heat off 4th Street asphalt, sudden summer downpours, and bridge
                commutes. Pull in for straight answers, clean bay work, and zero guesswork.
              </p>
            </div>

            <div className="mt-8 grid gap-4 border-t border-[#D4AF37]/25 pt-6 sm:grid-cols-2 lg:max-w-3xl">
              <a
                href={SHOP.phoneHref}
                className="flex items-center justify-between border border-[#D4AF37] bg-gradient-to-b from-[#E6C76E] to-[#B8923A] px-5 py-3.5 text-xs font-bold tracking-wider uppercase text-[#141619] transition hover:brightness-110"
              >
                <span>Call Direct</span>
                <span className="font-mono">{SHOP.phoneDisplay}</span>
              </a>
              <a
                href={SHOP.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#D4AF37]/45 bg-[#15171B] px-5 py-3.5 text-xs font-bold tracking-wider uppercase text-white transition hover:border-[#F3D98B] hover:text-[#E6C76E]"
              >
                <span>Google Maps</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="breakdown"
          className="border-b-2 border-[#D4AF37]/40 bg-[#171A1F] p-5 sm:p-8"
        >
          <div className="border border-[#D4AF37]/40 bg-[#1D2026] p-6 sm:p-8">
            <div className="border-b border-[#D4AF37]/25 pb-5">
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#D4AF37]">
                Calm Roadside &amp; Bay Guidance
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                What to do in case of a breakdown
              </h2>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#C7C2B8] sm:text-base sm:leading-relaxed">
              <p>
                Start by staying composed and moving out of active traffic flow whenever it is
                safe to do so. Signal early, steer clear of moving lanes, turn on your hazard
                lights, and give yourself room away from passing vehicles before assessing what is
                happening.
              </p>
              <p>
                Pay attention to how the vehicle behaves rather than pushing through warning
                signs. Unusual vibration, loss of steering confidence, heat buildup, or a tire
                losing air are signals to stop and evaluate carefully rather than continuing under
                load.
              </p>
              <p>
                Take a calm look at what you can observe safely from outside the traffic lane,
                keep basic vehicle details handy, and reach out for steady guidance on your next
                step. When you are ready to talk through tire or wheel conditions, call{' '}
                <a
                  href={SHOP.phoneHref}
                  className="font-semibold text-[#E6C76E] underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-white"
                >
                  {SHOP.phoneDisplay}
                </a>{' '}
                during shop hours.
              </p>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="border-b-2 border-[#D4AF37]/40 bg-[#191C21] p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#D4AF37]/35 bg-[#1E2229] px-5 py-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#D4AF37]">
                Interactive Service Wheel
              </p>
              <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Services, Bay Renderings &amp; Estimates
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setActiveIndex(prevIndex)}
                className={navBtnClass}
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex(nextIndex)}
                className={navBtnClass}
              >
                Next →
              </button>
            </div>
          </div>

          <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12">
            {wheelSlots.map(({ index, position }) => {
              const svc = SERVICES[index];
              const isCenter = position === 'center';

              return (
                <div
                  key={`${svc.id}-${position}`}
                  className={isCenter ? centerCardClass : sideCardClass}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border border-[#D4AF37]/25 bg-[#141619] px-3 py-2 text-xs">
                      <span className="font-bold tracking-wider uppercase text-[#D4AF37]">
                        {svc.tag}
                      </span>
                      <span className="font-mono font-bold text-white">
                        {svc.estimate}
                      </span>
                    </div>

                    <h3
                      className={
                        isCenter
                          ? 'mt-5 text-2xl font-bold text-white'
                          : 'mt-4 text-lg font-bold text-white'
                      }
                    >
                      {svc.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#C7C2B8]">
                      {svc.summary}
                    </p>
                  </div>

                  {isCenter && (
                    <div className="mt-6 space-y-4 border-t border-[#D4AF37]/25 pt-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold tracking-wider uppercase text-[#E6C76E]">
                          Live Bay Rendering
                        </span>
                        <span className="border border-[#D4AF37]/25 bg-[#15171B] px-2.5 py-1 font-mono text-[#D8D4CC]">
                          {svc.turnaround}
                        </span>
                      </div>

                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {svc.renderingSteps.map((step) => (
                          <button
                            key={step}
                            type="button"
                            disabled
                            className="cursor-default border border-[#D4AF37]/30 bg-[#141619] px-3 py-2.5 text-left text-xs font-medium text-[#EFECE6]"
                          >
                            {step}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#D4AF37]/20 bg-[#15171B] p-3">
                        <span className="text-xs text-[#A8A398]">{svc.note}</span>
                        <button
                          type="button"
                          onClick={() => setDrawerOpen(true)}
                          className="border border-[#D4AF37] bg-[#22262E] px-3.5 py-2 text-xs font-bold tracking-wider uppercase text-[#E6C76E] transition hover:bg-[#D4AF37] hover:text-[#141619]"
                        >
                          Inspect Full Sheet
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="contact"
          className="border-b-2 border-[#D4AF37]/40 bg-[#171A1F] p-5 sm:p-8"
        >
          <div className="mb-6 border border-[#D4AF37]/35 bg-[#1E2229] px-5 py-4">
            <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#D4AF37]">
              Location &amp; Hours
            </p>
            <h2 className="mt-0.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Contact
            </h2>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between space-y-6 border border-[#D4AF37]/45 bg-[#1D2026] p-6 sm:p-7 lg:col-span-5">
              <div className="space-y-4">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E6C76E]">
                  Shop Address &amp; Line
                </p>
                <p className="text-lg font-bold text-white">{SHOP.name}</p>
                <div className="border border-[#D4AF37]/25 bg-[#15171B] p-4 text-sm leading-relaxed text-[#C7C2B8]">
                  {SHOP.street}
                  <br />
                  {SHOP.cityStateZip}
                </div>
                <div className="border border-[#D4AF37]/25 bg-[#15171B] p-4 text-xs leading-relaxed text-[#B8B3A8]">
                  <img
                    src={MAP_IMAGE}
                    alt="Google Maps location preview for 3420 4th St N, St. Petersburg, FL"
                    className="h-16 w-full object-cover"
                  />
                </div>
              </div>

              <a
                href={SHOP.phoneHref}
                className="flex items-center justify-between border border-[#D4AF37] bg-gradient-to-b from-[#E6C76E] to-[#B8923A] px-5 py-3 text-sm font-bold text-[#141619] transition hover:brightness-110"
              >
                <span>Call Shop</span>
                <span className="font-mono">{SHOP.phoneDisplay}</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <figure className="group flex h-full flex-col justify-between border border-[#D4AF37]/50 bg-[#141619] p-3 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
                <div className="relative overflow-hidden border border-[#D4AF37]/30">
                  <img
                    src={WORKSHOP_IMAGE}
                    alt="Moody dusk automotive workshop illuminated in warm gold and deep shadow"
                    className="h-72 w-full object-cover brightness-95 contrast-110 transition duration-700 group-hover:scale-105 sm:h-96"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#141619]/75 via-transparent to-[#D4AF37]/15" />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border border-[#D4AF37]/25 bg-[#1D2026] px-3.5 py-2.5 text-xs text-[#B8B3A8]">
                  <span className="font-semibold text-white">
                    Evening Bay · {SHOP.cityStateZip}
                  </span>
                  <span className="font-mono text-[#E6C76E]">{SHOP.street}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 bg-[#141619] px-5 py-4 text-xs tracking-[0.12em] uppercase text-[#A8A398] sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rotate-45 border border-[#F3D98B] bg-[#D4AF37]" />
            <span>
              &copy; {new Date().getFullYear()} {SHOP.name}. All rights reserved.
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#D8D4CC]">
            {SHOP.street} · {SHOP.cityStateZip}
          </span>
        </footer>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75">
          <aside className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l-2 border-[#D4AF37] bg-[#181A1D] p-6 text-[#D8D4CC] sm:p-8">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4 border border-[#D4AF37]/35 bg-[#1F232A] p-4">
                <div>
                  <span className="text-xs font-bold tracking-wider uppercase text-[#D4AF37]">
                    {activeService.tag} · {activeService.turnaround}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {activeService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="border border-[#D4AF37]/50 bg-[#15171B] px-3.5 py-1.5 text-xs font-bold uppercase text-white transition hover:border-[#F3D98B] hover:text-[#E6C76E]"
                >
                  Close
                </button>
              </div>

              <div className="flex items-center justify-between border border-[#D4AF37] bg-[#22262E] px-5 py-4">
                <span className="text-xs font-bold tracking-wider uppercase text-[#C7C2B8]">
                  Estimated Bay Range
                </span>
                <span className="font-mono text-xl font-bold text-[#E6C76E]">
                  {activeService.estimate}
                </span>
              </div>

              <div className="border border-[#D4AF37]/30 bg-[#1D2026] p-4 text-sm leading-relaxed text-[#C7C2B8]">
                {activeService.summary}
              </div>

              <div className="space-y-3 border border-[#D4AF37]/30 bg-[#1D2026] p-4">
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#D4AF37]">
                  Bay Rendering Sequence
                </h4>
                <ul className="space-y-2 text-sm text-white">
                  {activeService.renderingSteps.map((step) => (
                    <li
                      key={step}
                      className="border border-[#D4AF37]/25 bg-[#15171B] px-3.5 py-2.5"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#D4AF37]/35 bg-[#15171B] p-4 text-xs leading-relaxed text-[#B8B3A8]">
                {activeService.note}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#D4AF37]/30 pt-5">
              <a
                href={SHOP.phoneHref}
                className="border border-[#D4AF37] bg-gradient-to-b from-[#E6C76E] to-[#B8923A] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-[#141619]"
              >
                Call {SHOP.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="border border-[#D4AF37]/45 bg-[#1E2229] px-4 py-2.5 text-xs font-bold tracking-wider uppercase text-[#D8D4CC] hover:border-[#F3D98B]"
              >
                Done
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}