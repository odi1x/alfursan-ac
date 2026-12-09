"use client";

import { useRef, useState } from "react";
import { createBranch } from "@/app/actions";

type BranchOption = { id: string; name: string };

export default function AddBranchForm({ branches }: { branches: BranchOption[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [waMessage, setWaMessage] = useState("");
  const [name, setName] = useState("");

  const derivedIntl = (() => {
    const digits = phone.replace(/\D/g, "");
    if (!digits) return "";
    if (digits.startsWith("00")) return `+${digits.slice(2)}`;
    if (digits.startsWith("966")) return `+${digits}`;
    if (digits.startsWith("0")) return `+966${digits.slice(1)}`;
    if (digits.length === 9) return `+966${digits}`;
    return `+${digits}`;
  })();

  const inputClass =
    "w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:ring-1 focus:ring-academy-red";

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        setIsSubmitting(true);
        setError("");
        try {
          const lat = parseFloat((formData.get("lat") as string) || "");
          const lng = parseFloat((formData.get("lng") as string) || "");

          await createBranch({
            name: (formData.get("name") as string) || "",
            slug: (formData.get("slug") as string) || "",
            landmark: (formData.get("landmark") as string) || "",
            phone: (formData.get("phone") as string) || "",
            whatsapp: (formData.get("whatsapp") as string) || "",
            waMessage: (formData.get("waMessage") as string) || "",
            mapsUrl: (formData.get("mapsUrl") as string) || "",
            lat: Number.isNaN(lat) ? 0 : lat,
            lng: Number.isNaN(lng) ? 0 : lng,
            rating: (formData.get("rating") as string) || "",
            ratingCount: (formData.get("ratingCount") as string) || "",
            copyPackagesFromBranchId: (formData.get("copyPackagesFrom") as string) || "",
          });

          formRef.current?.reset();
          setPhone("");
          setWhatsapp("");
          setWaMessage("");
          setName("");
        } catch (err) {
          setError(err instanceof Error ? err.message : "تعذّر إضافة الفرع.");
        } finally {
          setIsSubmitting(false);
        }
      }}
      className="bg-surface p-6 rounded-[16px] border border-line flex flex-col gap-4"
    >
      <div>
        <h3 className="font-bold font-display text-lg">إضافة فرع جديد</h3>
        <p className="text-xs text-muted mt-1">
          يمكن ترك الموقع والتقييم فارغين الآن وتعبئتهما لاحقاً. الباقات تُنسخ من فرع موجود إن اخترت.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-muted mb-1">اسم الفرع</label>
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: أكاديمية همة الفرسان - الفلاح"
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">الرابط المختصر (إنجليزي)</label>
          <input name="slug" placeholder="alfalah" required dir="ltr" pattern="[a-z0-9-]+" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs text-muted mb-1">العنوان (المعلم السريع)</label>
          <input name="landmark" placeholder="حي الفلاح — مقابل ..." className={inputClass} />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">رقم الاتصال</label>
          <input
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+966 56 684 0860"
            required
            dir="ltr"
            className={inputClass}
          />
          {derivedIntl && <span className="block text-[11px] text-muted mt-1" dir="ltr">سيُحفظ كـ {derivedIntl}</span>}
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">رقم الواتساب (اختياري — يُستنتج من الاتصال)</label>
          <input
            name="whatsapp"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="966566840860"
            dir="ltr"
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs text-muted mb-1">رسالة الواتساب (اختياري)</label>
          <input
            name="waMessage"
            value={waMessage}
            onChange={(e) => setWaMessage(e.target.value)}
            placeholder="السلام عليكم، أرغب بالاستفسار عن التسجيل في الفرع"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">رابط الموقع على Google Maps</label>
          <input name="mapsUrl" placeholder="https://share.google/..." dir="ltr" className={inputClass} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted mb-1">خط العرض (lat)</label>
            <input name="lat" placeholder="21.4414375" dir="ltr" className={inputClass} />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">خط الطول (lng)</label>
            <input name="lng" placeholder="39.7840625" dir="ltr" className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">تقييم جوجل (مثال: 4.8)</label>
          <input name="rating" placeholder="4.8" dir="ltr" className={inputClass} />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">عدد التقييمات (مثال: 12+)</label>
          <input name="ratingCount" placeholder="12+" dir="ltr" className={inputClass} />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">نسخ باقات من فرع</label>
          <select name="copyPackagesFrom" className={inputClass}>
            <option value="">بدون باقات</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="text-sm text-[#FF8A8F] bg-[rgba(226,7,19,.12)] border border-[rgba(226,7,19,.35)] rounded-[12px] px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-academy-red text-white py-2.5 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        {isSubmitting ? "جارٍ الإضافة..." : "إضافة الفرع"}
      </button>
    </form>
  );
}
