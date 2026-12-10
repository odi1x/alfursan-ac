"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { formatPhoneDisplay } from "@/lib/phone";

type Branch = {
  id: string;
  name: string;
  phone: string;
  phoneIntl: string;
  whatsapp: string;
  waMessage: string;
};

export default function ContactBar({ branches, currentBranchId }: { branches: Branch[]; currentBranchId?: string }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetChannel, setSheetChannel] = useState<"call" | "whatsapp">("call");
  const sheetRef = useRef<HTMLDivElement>(null);

  const waLink = (b: Branch) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(b.waMessage)}`;
  const telLink = (b: Branch) => `tel:${b.phoneIntl}`;

  const openSheet = (channel: "call" | "whatsapp") => {
    setSheetChannel(channel);
    setSheetOpen(true);
  };

  const closeSheet = () => setSheetOpen(false);

  useEffect(() => {
    if (!sheetOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeSheet();
        return;
      }

      if (e.key !== "Tab") return;

      const focusables = sheetRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      sheetRef.current?.querySelector<HTMLElement>("a[href], button:not([disabled])")?.focus();
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [sheetOpen]);

  const currentBranch = currentBranchId ? branches.find((b) => b.id === currentBranchId) : undefined;

  return (
    <>
      <div className="fixed bottom-0 inset-x-0 z-[60] bg-[rgba(15,15,18,.92)] backdrop-blur-[14px] border-t border-line pb-[calc(12px+env(safe-area-inset-bottom))] pt-[12px] px-[16px]">
        <div className="w-[min(100%,1060px)] mx-auto grid grid-cols-2 gap-[10px] sm:grid-cols-[280px_280px] sm:justify-center">
          {currentBranch ? (
            <>
              <a
                href={waLink(currentBranch)}
                target="_blank"
                rel="noopener"
                aria-label={`تواصل عبر واتساب — ${currentBranch.name}`}
                className="flex items-center justify-center gap-[9px] font-display font-semibold text-[1rem] rounded-[13px] px-[10px] py-[14px] min-h-[54px] text-white transition-transform duration-150 active:scale-[.97] bg-whatsapp shadow-[0_8px_24px_rgba(15,122,58,.35)]"
              >
                <WhatsAppIcon className="w-[21px] h-[21px] shrink-0" />
                <span>واتساب</span>
              </a>
              <a
                href={telLink(currentBranch)}
                aria-label={`اتصل بفرع ${currentBranch.name}`}
                className="flex items-center justify-center gap-[9px] font-display font-semibold text-[1rem] rounded-[13px] px-[10px] py-[14px] min-h-[54px] text-white transition-transform duration-150 active:scale-[.97] bg-academy-red shadow-[0_8px_24px_rgba(226,7,19,.32)]"
              >
                <PhoneIcon className="w-[21px] h-[21px] shrink-0" />
                <span>اتصل الآن</span>
              </a>
            </>
          ) : (
            <>
              <button
                onClick={() => openSheet("whatsapp")}
                aria-label="تواصل عبر واتساب — اختر الفرع"
                className="flex items-center justify-center gap-[9px] font-display font-semibold text-[1rem] rounded-[13px] px-[10px] py-[14px] min-h-[54px] text-white transition-transform duration-150 active:scale-[.97] bg-whatsapp shadow-[0_8px_24px_rgba(15,122,58,.35)]"
              >
                <WhatsAppIcon className="w-[21px] h-[21px] shrink-0" />
                <span>واتساب</span>
              </button>
              <button
                onClick={() => openSheet("call")}
                aria-label="اتصل بنا — اختر الفرع"
                className="flex items-center justify-center gap-[9px] font-display font-semibold text-[1rem] rounded-[13px] px-[10px] py-[14px] min-h-[54px] text-white transition-transform duration-150 active:scale-[.97] bg-academy-red shadow-[0_8px_24px_rgba(226,7,19,.32)]"
              >
                <PhoneIcon className="w-[21px] h-[21px] shrink-0" />
                <span>اتصل الآن</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Sheet Backdrop */}
      <div
        className={`fixed inset-0 z-[70] bg-black/60 transition-opacity duration-200 ${sheetOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={closeSheet}
        aria-hidden="true"
      />

      {/* Bottom Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label="اختر الفرع للتواصل"
        aria-hidden={!sheetOpen}
        inert={!sheetOpen}
        className={`fixed bottom-0 inset-x-0 z-[71] bg-surface-2 rounded-t-[22px] border border-line border-b-0 px-[20px] pb-[calc(26px+env(safe-area-inset-bottom))] pt-[22px] transition-transform duration-[250ms] ${sheetOpen ? "translate-y-0" : "translate-y-full"}`}
      >
        <h2 className="font-display font-[700] text-[1.15rem] text-center mb-[16px]">اختر الفرع للتواصل</h2>
        <div className="flex flex-col gap-[10px]">
          {branches.map((b) => (
            <a
              key={b.id}
              href={sheetChannel === "whatsapp" ? waLink(b) : telLink(b)}
              target={sheetChannel === "whatsapp" ? "_blank" : undefined}
              rel={sheetChannel === "whatsapp" ? "noopener" : undefined}
              onClick={closeSheet}
              className="flex items-center justify-between bg-surface border border-line rounded-[14px] px-[18px] py-[16px] font-display font-semibold text-[1.02rem] w-full text-start hover:border-academy-red/60 transition-colors duration-200"
            >
              <span>
                {b.name}
                <small className="block font-body font-normal text-muted text-[.76rem] tabular-nums" dir="ltr">
                  {formatPhoneDisplay(b.phone)}
                </small>
              </span>
              <ArrowIcon className="w-[18px] h-[18px] shrink-0 text-academy-red-light rotate-180" />
            </a>
          ))}
        </div>
        <button onClick={closeSheet} className="block mx-auto mt-[14px] text-muted text-[.85rem] hover:text-ink transition-colors duration-200">
          إغلاق
        </button>
      </div>
    </>
  );
}
