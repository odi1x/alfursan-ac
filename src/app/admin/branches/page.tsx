import prisma from "@/lib/prisma";
import { copyPackagesToBranch, updateBranch } from "@/app/actions";
import AddBranchForm from "./AddBranchForm";
import BranchContentEditor from "./BranchContentEditor";

export const dynamic = "force-dynamic";

export default async function BranchesAdmin() {
  const branches = await prisma.branch.findMany({
    include: { packages: true },
    orderBy: { createdAt: "asc" },
  });

  let contents: Record<string, { id: string; key: string; title: string; icon: string; items: string }[]> = {};
  let contentError = "";

  try {
    const rows = await prisma.branchContent.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
    contents = rows.reduce<Record<string, typeof rows>>((acc, row) => {
      acc[row.branchId] = [...(acc[row.branchId] || []), row];
      return acc;
    }, {});
  } catch {
    contentError = "جدول محتوى الفروع غير موجود في قاعدة البيانات بعد. نفّذ npx prisma db push ثم أعد تحميل الصفحة.";
  }

  const inputClass =
    "w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70";

  return (
    <div className="animate-rise">
      <h2 className="text-2xl font-bold font-display mb-8">إدارة الفروع</h2>

      {contentError && (
        <p role="alert" className="mb-6 text-sm text-danger bg-[rgba(226,7,19,.12)] border border-[rgba(226,7,19,.35)] rounded-[12px] px-4 py-3">
          {contentError}
        </p>
      )}

      <AddBranchForm branches={branches.map((b) => ({ id: b.id, name: b.name }))} />

      <div className="grid grid-cols-1 gap-6 mt-8">
        {branches.map((b) => (
          <div key={b.id} className="bg-surface p-6 rounded-[16px] border border-line flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold font-display text-lg text-academy-red-light">{b.name}</h3>
              <div className="flex items-center gap-3 text-xs text-muted">
                <span className="tabular-nums">{b.packages.length} باقة</span>
                <a href={`/branch/${b.slug}`} target="_blank" className="underline hover:text-academy-red-light">
                  عرض صفحة الفرع
                </a>
              </div>
            </div>

            <form
              action={async (formData) => {
                "use server";
                await updateBranch(b.id, {
                  name: (formData.get("name") as string) || "",
                  slug: (formData.get("slug") as string) || "",
                  landmark: (formData.get("landmark") as string) || "",
                  phone: (formData.get("phone") as string) || "",
                  whatsapp: (formData.get("whatsapp") as string) || "",
                  waMessage: (formData.get("waMessage") as string) || "",
                  mapsUrl: (formData.get("mapsUrl") as string) || "",
                  lat: parseFloat((formData.get("lat") as string) || "") || 0,
                  lng: parseFloat((formData.get("lng") as string) || "") || 0,
                  rating: (formData.get("rating") as string) || "",
                  ratingCount: (formData.get("ratingCount") as string) || "",
                });
              }}
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs text-muted mb-1">اسم الفرع</span>
                  <input name="name" defaultValue={b.name} required className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs text-muted mb-1">الرابط المختصر (إنجليزي)</span>
                  <input name="slug" defaultValue={b.slug} required dir="ltr" pattern="[a-z0-9-]+" className={inputClass} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="block text-xs text-muted mb-1">العنوان (المعلم السريع)</span>
                  <input name="landmark" defaultValue={b.landmark} className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs text-muted mb-1">رقم الاتصال</span>
                  <input name="phone" defaultValue={b.phone} required dir="ltr" className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs text-muted mb-1">رقم الواتساب (بدون 00)</span>
                  <input name="whatsapp" defaultValue={b.whatsapp} dir="ltr" className={inputClass} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="block text-xs text-muted mb-1">رسالة الواتساب</span>
                  <input name="waMessage" defaultValue={b.waMessage} className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs text-muted mb-1">رابط الموقع على Google Maps</span>
                  <input name="mapsUrl" defaultValue={b.mapsUrl} dir="ltr" className={inputClass} />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="block text-xs text-muted mb-1">خط العرض (lat)</span>
                    <input name="lat" defaultValue={b.lat || ""} dir="ltr" className={inputClass} />
                  </label>
                  <label className="block">
                    <span className="block text-xs text-muted mb-1">خط الطول (lng)</span>
                    <input name="lng" defaultValue={b.lng || ""} dir="ltr" className={inputClass} />
                  </label>
                </div>
                <label className="block">
                  <span className="block text-xs text-muted mb-1">تقييم جوجل (مثال: 4.8)</span>
                  <input name="rating" defaultValue={b.rating} dir="ltr" className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs text-muted mb-1">عدد التقييمات (مثال: 12+)</span>
                  <input name="ratingCount" defaultValue={b.ratingCount} dir="ltr" className={inputClass} />
                </label>
              </div>

              <button type="submit" className="bg-academy-red text-white py-2 px-6 rounded-[12px] w-fit font-display font-semibold hover:opacity-90 transition-opacity">
                حفظ التعديلات
              </button>
            </form>

            <div className="border-t border-line pt-5">
              <h4 className="font-display font-semibold text-sm mb-3">محتوى الفرع (أعمار، أوقات، أنشطة)</h4>
              <BranchContentEditor branchId={b.id} contents={contents[b.id] || []} />
            </div>

            <div className="border-t border-line pt-5">
              <h4 className="font-display font-semibold text-sm mb-3">نسخ باقات من فرع آخر</h4>
              <form
                action={async (formData) => {
                  "use server";
                  const sourceBranchId = (formData.get("sourceBranchId") as string) || "";
                  if (sourceBranchId) {
                    await copyPackagesToBranch(sourceBranchId, b.id);
                  }
                }}
                className="flex flex-wrap items-end gap-3"
              >
                <div className="min-w-[220px] flex-1">
                  <label className="block">
                    <span className="block text-xs text-muted mb-1">مصدر النسخ</span>
                    <select name="sourceBranchId" className={inputClass} defaultValue="">
                      <option value="">اختر الفرع...</option>
                      {branches
                        .filter((other) => other.id !== b.id)
                        .map((other) => (
                          <option key={other.id} value={other.id}>
                            {other.name}
                          </option>
                        ))}
                    </select>
                  </label>
                </div>
                <button type="submit" className="bg-surface-2 border border-line text-white py-2.5 px-5 rounded-[12px] font-display font-semibold hover:border-academy-red hover:text-academy-red-light transition-colors">
                  نسخ الباقات
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
