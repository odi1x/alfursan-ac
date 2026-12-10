"use client";

import { useState, useRef } from "react";
import ImageKitUploader from "@/components/ImageKitUploader";
import { createPlayer } from "@/app/actions";

const SPL_TEAMS = [
  "نادي الهلال",
  "نادي النصر",
  "نادي الاتحاد",
  "نادي الأهلي",
  "نادي الشباب",
  "نادي الاتفاق",
  "نادي التعاون",
  "نادي الفيحاء",
  "نادي ضمك",
  "نادي الخليج",
  "نادي الرائد",
  "نادي الوحدة",
  "نادي أبها",
  "نادي الطائي",
  "نادي الأخدود",
  "نادي الرياض",
  "نادي الحزم",
  "نادي القادسية"
];

export default function AddPlayerForm() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={async (formData) => {
      const name = formData.get("name") as string;
      const club = formData.get("club") as string;
      const year = formData.get("year") as string;

      await createPlayer({ name, club, year, imageUrl });

      formRef.current?.reset();
      setImageUrl(null);
    }} className="bg-surface p-6 rounded-[16px] border border-line mb-8 flex flex-col gap-4">
      <h3 className="font-bold font-display text-lg">إضافة لاعب جديد</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs text-muted mb-1">اسم اللاعب</span>
          <input name="name" placeholder="مثال: محمد العتيبي" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">النادي</span>
          <select name="club" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70">
            {SPL_TEAMS.map((team) => (
               <option key={team} value={team}>{team}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">سنة الميلاد</span>
          <input name="year" placeholder="مثال: 2010" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
      </div>

      <div className="mt-2">
        <span className="block text-sm mb-2 text-muted">صورة اللاعب</span>
        <ImageKitUploader
          folder="/players"
          onUploadSuccess={(url) => setImageUrl(url)}
        />
      </div>

      <button type="submit" className="bg-academy-red text-white py-2 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity mt-4">إضافة لاعب</button>
    </form>
  );
}
