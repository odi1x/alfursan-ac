"use client";

import { useRef } from "react";
import { createReview } from "@/app/actions";

export default function AddReviewForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={async (formData) => {
      const author = formData.get("author") as string;
      const text = formData.get("text") as string;
      const rating = parseInt(formData.get("rating") as string);

      await createReview({ author, text, rating });
      formRef.current?.reset();
    }} className="bg-surface p-6 rounded-[16px] border border-line mb-8 flex flex-col gap-4">
      <h3 className="font-bold font-display text-lg">إضافة تقييم جديد</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs text-muted mb-1">اسم الكاتب</span>
          <input name="author" placeholder="مثال: محمد العتيبي" required className="bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">التقييم</span>
          <select name="rating" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70">
            <option value="5">5 نجوم — ممتاز</option>
            <option value="4">4 نجوم — جيد جداً</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="block text-xs text-muted mb-1">نص التقييم</span>
        <textarea name="text" placeholder="اكتب رأيك في الفرع والتدريب" required rows={3} className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70 resize-none"></textarea>
      </label>

      <button type="submit" className="bg-academy-red text-white py-2 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity">إضافة التقييم</button>
    </form>
  );
}
