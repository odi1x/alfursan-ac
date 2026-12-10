"use client";

import { useRef } from "react";
import { createAnnouncement } from "@/app/actions";

export default function AddAnnouncementForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={async (formData) => {
      const title = formData.get("title") as string;
      const content = formData.get("content") as string;

      await createAnnouncement({ title, content });
      formRef.current?.reset();
    }} className="bg-surface p-6 rounded-[16px] border border-line mb-8 flex flex-col gap-4">
      <h3 className="font-bold font-display text-lg">إضافة إعلان جديد</h3>

      <label className="block">
        <span className="block text-xs text-muted mb-1">عنوان الإعلان</span>
        <input name="title" placeholder="مثال: فتح التسجيل للفصل الجديد" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
      </label>
      <label className="block">
        <span className="block text-xs text-muted mb-1">نص الإعلان</span>
        <textarea name="content" placeholder="اكتب تفاصيل الإعلان" required rows={4} className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70 resize-none"></textarea>
      </label>

      <button type="submit" className="bg-academy-red text-white py-2 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity">نشر الإعلان</button>
    </form>
  );
}
