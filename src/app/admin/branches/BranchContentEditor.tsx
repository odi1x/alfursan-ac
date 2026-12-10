"use client";

import { useState } from "react";
import { createBranchContent, deleteBranchContent, updateBranchContent } from "@/app/actions";
import { CONTENT_KEY_OPTIONS, ICON_KEYS } from "@/lib/branchContent";

type Content = { id: string; key: string; title: string; icon: string; items: string };

const inputClass =
  "w-full bg-surface-2 border border-line rounded-[12px] p-3 text-sm focus:border-academy-red/70";

export default function BranchContentEditor({ branchId, contents }: { branchId: string; contents: Content[] }) {
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");

  const availableKeys = CONTENT_KEY_OPTIONS.filter((o) => !contents.some((c) => c.key === o.key));

  async function run(id: string, action: () => Promise<void>) {
    setPending(id);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذّر الحفظ.");
    } finally {
      setPending("");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {contents.length === 0 && (
        <p className="text-xs text-muted">
          لا يوجد محتوى مخصص — تُعرض حالياً التفاصيل العامة للأكاديمية. أضف قسماً لتخصيص ages أو الأنشطة لاحقاً.
        </p>
      )}

      {contents.map((c) => (
        <form
          key={c.id}
          action={async (formData) => {
            await run(c.id, () =>
              updateBranchContent(c.id, {
                title: (formData.get("title") as string) || "",
                icon: (formData.get("icon") as string) || "star",
                items: (formData.get("items") as string) || "",
              }),
            );
          }}
          className="border border-line rounded-[14px] p-4 bg-surface-2/40 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted">
              القسم: {CONTENT_KEY_OPTIONS.find((o) => o.key === c.key)?.label || c.key}
            </span>
            <button
              type="button"
              disabled={pending === c.id}
              onClick={() => run(c.id, () => deleteBranchContent(c.id))}
              className="text-danger text-xs hover:underline disabled:opacity-60"
            >
              حذف
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_150px] gap-3">
            <label className="block">
              <span className="sr-only">عنوان القسم</span>
              <input name="title" defaultValue={c.title} placeholder="عنوان القسم" required className={inputClass} />
            </label>
            <label className="block">
              <span className="sr-only">أيقونة القسم</span>
              <select name="icon" defaultValue={c.icon} className={inputClass}>
                {ICON_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="sr-only">محتوى القسم</span>
            <textarea
              name="items"
              defaultValue={c.items}
              rows={4}
              placeholder="سطر واحد لكل معلومة"
              className={`${inputClass} leading-[1.8] min-h-[100px]`}
            />
          </label>

          <button
            type="submit"
            disabled={pending === c.id}
            className="bg-academy-red/90 text-white py-2 px-5 rounded-[10px] w-fit text-sm font-semibold hover:opacity-90 disabled:opacity-60"
          >
            حفظ القسم
          </button>
        </form>
      ))}

      {availableKeys.length > 0 && (
        <form
          action={async (formData) => {
            const key = (formData.get("key") as string) || "custom";
            const option = CONTENT_KEY_OPTIONS.find((o) => o.key === key);
            await run(`new-${key}`, () =>
              createBranchContent({
                branchId,
                key,
                title: (formData.get("title") as string) || option?.title || "قسم مخصص",
                icon: (formData.get("icon") as string) || option?.icon || "star",
                items: (formData.get("items") as string) || "",
              }),
            );
          }}
          className="border border-dashed border-line rounded-[14px] p-4 flex flex-col gap-3"
        >
          <span className="text-xs text-muted">إضافة قسم مخصص لهذا الفرع</span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <span className="sr-only">نوع القسم</span>
              <select name="key" className={inputClass}>
                {availableKeys.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="sr-only">عنوان القسم</span>
              <input name="title" placeholder="عنوان القسم" className={inputClass} />
            </label>
            <label className="block">
              <span className="sr-only">أيقونة القسم</span>
              <select name="icon" className={inputClass}>
                {ICON_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="sr-only">محتوى القسم</span>
            <textarea
              name="items"
              rows={3}
              placeholder="سطر واحد لكل معلومة"
              className={`${inputClass} leading-[1.8] min-h-[80px]`}
            />
          </label>

          <button
            type="submit"
            disabled={pending.startsWith("new-")}
            className="bg-surface-2 border border-line text-white py-2 px-5 rounded-[10px] w-fit text-sm font-semibold hover:border-academy-red hover:text-academy-red-light transition-colors disabled:opacity-60"
          >
            إضافة القسم
          </button>
        </form>
      )}

      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
