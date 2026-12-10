"use client";

import { useState, useRef } from "react";
import ImageKitUploader from "@/components/ImageKitUploader";
import { createCoach } from "@/app/actions";

export default function AddCoachForm() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={async (formData) => {
      const name = formData.get("name") as string;
      const bio = formData.get("bio") as string;

      await createCoach({ name, bio, imageUrl });

      formRef.current?.reset();
      setImageUrl(null);
    }} className="bg-surface p-6 rounded-[16px] border border-line mb-8 flex flex-col gap-4">
      <h3 className="font-bold font-display text-lg">إضافة مدرب جديد</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs text-muted mb-1">اسم المدرب</span>
          <input name="name" placeholder="مثال: محمد العتيبي" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
        <label className="block">
          <span className="block text-xs text-muted mb-1">نبذة</span>
          <input name="bio" placeholder="مثال: معتمد بخبرة 6 سنوات" required className="w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70" />
        </label>
      </div>

      <div className="mt-2">
        <span className="block text-sm mb-2 text-muted">صورة المدرب</span>
        <ImageKitUploader
          folder="/coaches"
          onUploadSuccess={(url) => setImageUrl(url)}
        />
      </div>

      <button type="submit" className="bg-academy-red text-white py-2 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity mt-4">إضافة مدرب</button>
    </form>
  );
}
