"use client";

import { useRef } from "react";
import { createPackage } from "@/app/actions";

type Branch = { id: string, name: string };

export default function AddPackageForm({ branches }: { branches: Branch[] }) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={async (formData) => {
      const branchId = formData.get("branchId") as string;
      const name = formData.get("name") as string;
      const price = parseInt(formData.get("price") as string);
      const unit = formData.get("unit") as string;
      const sessions = formData.get("sessions") as string;
      const note = formData.get("note") as string;
      const featured = formData.get("featured") === "on";

      await createPackage({ branchId, name, price, unit, sessions, note, featured });

      formRef.current?.reset();
    }} className="bg-surface p-6 rounded-[16px] border border-line mb-8 flex flex-col gap-4">
      <h3 className="font-bold font-display text-lg">إضافة باقة جديدة</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs text-muted mb-1">الفرع</span>
          <select name="branchId" className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" required>
            <option value="">اختر الفرع...</option>
            {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">اسم الباقة</span>
          <input name="name" placeholder="مثال: الباقة الشهرية" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">السعر</span>
          <input name="price" type="number" placeholder="250" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">الوحدة (مثال: ريال / شهر)</span>
          <input name="unit" placeholder="ريال / شهر" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">عدد الحصص</span>
          <input name="sessions" placeholder="مثال: 8 حصص أسبوعياً" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">ملاحظة إضافية (اختياري)</span>
          <input name="note" placeholder="ملاحظة إضافية" className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" name="featured" id="featured" className="w-4 h-4 text-academy-red bg-surface-2 border-line rounded focus:ring-academy-red focus:ring-offset-bg" />
        <label htmlFor="featured" className="text-sm">تمييز كـ &quot;الأكثر توفيراً&quot;</label>
      </div>
      <button type="submit" className="bg-academy-red text-white py-2 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity">إضافة</button>
    </form>
  );
}
