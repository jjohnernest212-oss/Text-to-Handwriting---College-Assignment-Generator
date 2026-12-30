import React from 'react';
import { Coffee, Feather } from 'lucide-react';
import { AppPage } from '../types';
import { PolicyTab } from './PolicyModal';
import GitHubMotionButton from './GitHubMotionButton';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
  onOpenPolicy: (type: PolicyTab) => void;
  onOpenBuyCoffee: () => void;
  onOpenShare: () => void;
}

export default function Footer({
  onNavigate,
  onOpenPolicy,
  onOpenBuyCoffee,
  onOpenShare,
}: FooterProps) {
  const linkClass =
    'cursor-pointer text-sm text-[#4A433A] hover:text-[#9A4319] transition-colors text-left';

  return (
    <footer className="relative overflow-hidden border-t border-[#DDD2BC] bg-[#FAF4E8]/94 text-[#4A433A]">
      {/* Light smaller cursive background signature in footer */}
      <div
        aria-hidden="true"
        className="jiech-bg-watermark absolute inset-0 flex items-center justify-center px-6 overflow-hidden pointer-events-none select-none"
      >
        <span className="jiech-watermark-3d text-[clamp(2.25rem,5.5vw,4rem)] font-normal leading-none whitespace-nowrap max-w-full text-center">
          jiech
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column — no duplicate logo, spotlights Made by Plenty & animated GitHub follow */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="cursor-pointer text-lg font-extrabold tracking-tight text-[#1E1B18] hover:text-[#9A4319] transition-colors text-left"
              >
                Human Handwriting
              </button>
              <p className="text-xs font-semibold tracking-wide text-[#9A4319]">
                Made by Plenty · follow on GitHub to see new ideas
              </p>
            </div>

            <p className="text-sm leading-relaxed max-w-sm text-[#4A433A]">
              A clean, hand-coded browser tool for turning typed notes into neat handwritten sheets. 19 open scripts, 23 notebook rulings, margin guides, and print-ready A4 PDF export—all private on your device.
            </p>

            <div className="flex flex-col items-start gap-3 pt-1">
              <GitHubMotionButton
                href="https://github.com/jjohnernest212-oss"
                handle="Plenty"
              />

              <button
                type="button"
                onClick={onOpenBuyCoffee}
                className="cursor-pointer px-4 py-2 rounded-xl text-xs font-semibold border border-[#E2C2A8] bg-[#F6EBE0] hover:bg-[#EDD9C5] text-[#8F3D15] inline-flex items-center gap-1.5 transition-colors"
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Buy Plenty a Coffee (UPI &amp; Bitcoin)</span>
              </button>
            </div>
          </div>

          {/* Product Column */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E1B18]">
              Studio
            </h3>
            <ul className="space-y-2.5 flex flex-col items-start">
              <li>
                <button type="button" onClick={() => onNavigate('editor')} className={linkClass}>
                  Handwriting Editor
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('features')} className={linkClass}>
                  Features
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('styles')} className={linkClass}>
                  Handwriting Styles
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('papers')} className={linkClass}>
                  Paper Templates
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E1B18]">
              Resources
            </h3>
            <ul className="space-y-2.5 flex flex-col items-start">
              <li>
                <button type="button" onClick={() => onNavigate('tools')} className={linkClass}>
                  Tools Directory
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenBuyCoffee} className={linkClass}>
                  Tip / Buy Coffee
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenShare} className={linkClass}>
                  Share With Friends
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('faq')} className={linkClass}>
                  FAQ &amp; Help
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Support Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E1B18]">
              Policies &amp; Help
            </h3>
            <ul className="space-y-2.5 flex flex-col items-start">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('about')}
                  className={linkClass}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('contact')}
                  className={linkClass}
                >
                  Contact &amp; Support
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className={linkClass}
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className={linkClass}
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('copyright')}
                  className={linkClass}
                >
                  Copyright &amp; Font Credits
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Handwritten Ink Signature Row */}
        <div className="mt-10 pt-6 border-t border-[#DDD2BC] flex flex-col items-center justify-center text-center gap-3">
          <div
            aria-label="Signed by jiech"
            className="jiech-signature-plaque flex flex-col items-center leading-none select-none"
          >
            <div className="flex items-baseline gap-2">
              <span className="inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#8F7F6D]">
                <Feather className="w-2.5 h-2.5 text-[#9A4319]/75" aria-hidden="true" />
                signed
              </span>
              <span className="jiech-signature-3d text-[1.95rem] sm:text-[2.15rem] leading-none lowercase pr-1">
                jiech
              </span>
            </div>

            <svg
              width="86"
              height="7"
              viewBox="0 0 86 7"
              fill="none"
              aria-hidden="true"
              className="-mt-0.5 text-[#9A4319]/55"
            >
              <path
                d="M2 5.2C22 1.8 54 1.3 84 3.8"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-xs text-[#5C5347]">
            <span>&copy; 2026 Human Handwriting · Made by Plenty</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C8B99F]">·</span>
            <span>Clean Browser-Private Code · Open Font Credits</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
