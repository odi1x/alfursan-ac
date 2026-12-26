"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { normalizePhone } from "@/lib/phone";

async function checkAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error("Unauthorized");
  }
}

// Packages
export async function createPackage(data: { name: string, price: number, unit: string, sessions: string, note: string | null, featured: boolean, branchId: string }) {
  await checkAuth();
  await prisma.package.create({ data });
  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
}

export async function updatePackage(id: string, data: { name: string, price: number, unit: string, sessions: string, note: string | null, featured: boolean }) {
  await checkAuth();
  await prisma.package.update({ where: { id }, data });
  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/packages`, "page");
}

export async function deletePackage(id: string) {
  await checkAuth();
  await prisma.package.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
}

// Coaches
export async function createCoach(data: { name: string, bio: string, imageUrl: string | null }) {
  await checkAuth();
  await prisma.coach.create({ data });
  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
}

export async function deleteCoach(id: string) {
  await checkAuth();
  await prisma.coach.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
}

// Reviews
export async function createReview(data: { author: string, text: string, rating: number }) {
  await checkAuth();
  await prisma.review.create({ data });
  revalidatePath("/");
}

export async function deleteReview(id: string) {
  await checkAuth();
  await prisma.review.delete({ where: { id } });
  revalidatePath("/");
}

// Players
export async function createPlayer(data: { name: string, club: string, year: string, imageUrl: string | null }) {
  await checkAuth();
  await prisma.player.create({ data });
  revalidatePath("/");
}

export async function deletePlayer(id: string) {
  await checkAuth();
  await prisma.player.delete({ where: { id } });
  revalidatePath("/");
}

// Branches
export type BranchInput = {
  name: string;
  slug: string;
  landmark: string;
  phone: string;
  whatsapp?: string;
  waMessage?: string;
  mapsUrl?: string;
  lat?: number;
  lng?: number;
  rating?: string;
  ratingCount?: string;
  copyPackagesFromBranchId?: string;
};

export async function createBranch(data: BranchInput) {
  await checkAuth();

  const slug = data.slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error("الرابط المختصر يجب أن يكون بحروف إنجليزية صغيرة وأرقام وشرطات فقط.");
  }

  const existing = await prisma.branch.findUnique({ where: { slug } });
  if (existing) {
    throw new Error("يوجد فرع بنفس الرابط المختصر.");
  }

  const phone = normalizePhone(data.phone);
  const whatsapp = (data.whatsapp || "").trim() || phone.whatsapp;

  const branch = await prisma.branch.create({
    data: {
      slug,
      name: data.name.trim(),
      landmark: (data.landmark || "").trim(),
      phone: phone.phone,
      phoneIntl: phone.phoneIntl,
      whatsapp,
      waMessage: (data.waMessage || "").trim() || `السلام عليكم، أرغب بالاستفسار عن التسجيل في ${data.name.trim()}`,
      mapsUrl: (data.mapsUrl || "").trim(),
      lat: Number.isFinite(data.lat) ? Number(data.lat) : 0,
      lng: Number.isFinite(data.lng) ? Number(data.lng) : 0,
      rating: (data.rating || "").trim(),
      ratingCount: (data.ratingCount || "").trim(),
    },
  });

  if (data.copyPackagesFromBranchId) {
    const source = await prisma.package.findMany({
      where: { branchId: data.copyPackagesFromBranchId },
      orderBy: { createdAt: "asc" },
    });

    if (source.length > 0) {
      await prisma.package.createMany({
        data: source.map((p) => ({
          name: p.name,
          price: p.price,
          unit: p.unit,
          sessions: p.sessions,
          note: p.note,
          featured: p.featured,
          branchId: branch.id,
        })),
      });
    }
  }

  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/branches`, "page");
  revalidatePath(`/admin/packages`, "page");
}

export async function updateBranch(
  id: string,
  data: {
    name: string;
    slug: string;
    landmark: string;
    phone: string;
    whatsapp: string;
    waMessage: string;
    mapsUrl: string;
    lat: number;
    lng: number;
    rating: string;
    ratingCount: string;
  },
) {
  await checkAuth();

  const slug = data.slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error("الرابط المختصر يجب أن يكون بحروف إنجليزية صغيرة وأرقام وشرطات فقط.");
  }

  const clash = await prisma.branch.findFirst({ where: { slug, NOT: { id } } });
  if (clash) {
    throw new Error("يوجد فرع آخر بنفس الرابط المختصر.");
  }

  const phone = normalizePhone(data.phone);
  const whatsapp = (data.whatsapp || "").trim() || phone.whatsapp;

  await prisma.branch.update({
    where: { id },
    data: {
      name: data.name.trim(),
      slug,
      landmark: data.landmark.trim(),
      phone: phone.phone,
      phoneIntl: phone.phoneIntl,
      whatsapp,
      waMessage: data.waMessage.trim(),
      mapsUrl: data.mapsUrl.trim(),
      lat: Number.isFinite(data.lat) ? Number(data.lat) : 0,
      lng: Number.isFinite(data.lng) ? Number(data.lng) : 0,
      rating: data.rating.trim(),
      ratingCount: data.ratingCount.trim(),
    },
  });

  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/branches`, "page");
  revalidatePath(`/admin/packages`, "page");
}

export async function copyPackagesToBranch(sourceBranchId: string, targetBranchId: string) {
  await checkAuth();

  if (sourceBranchId === targetBranchId) {
    throw new Error("لا يمكن نسخ الباقات إلى نفس الفرع.");
  }

  const source = await prisma.package.findMany({
    where: { branchId: sourceBranchId },
    orderBy: { createdAt: "asc" },
  });

  await prisma.package.deleteMany({ where: { branchId: targetBranchId } });

  if (source.length > 0) {
    await prisma.package.createMany({
      data: source.map((p) => ({
        name: p.name,
        price: p.price,
        unit: p.unit,
        sessions: p.sessions,
        note: p.note,
        featured: p.featured,
        branchId: targetBranchId,
      })),
    });
  }

  revalidatePath("/");
  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/packages`, "page");
}

// Branch content (per-branch ages, schedule, activities, ...)
export async function createBranchContent(data: { branchId: string; key: string; title: string; icon: string; items: string }) {
  await checkAuth();

  const key = data.key.trim();
  const existing = await prisma.branchContent.findUnique({ where: { branchId_key: { branchId: data.branchId, key } } });

  if (existing) {
    await prisma.branchContent.update({
      where: { id: existing.id },
      data: { title: data.title.trim(), icon: data.icon, items: data.items },
    });
  } else {
    await prisma.branchContent.create({
      data: {
        branchId: data.branchId,
        key,
        title: data.title.trim(),
        icon: data.icon,
        items: data.items,
      },
    });
  }

  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/branches`, "page");
}

export async function updateBranchContent(id: string, data: { title: string; icon: string; items: string }) {
  await checkAuth();

  await prisma.branchContent.update({
    where: { id },
    data: { title: data.title.trim(), icon: data.icon, items: data.items },
  });

  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/branches`, "page");
}

export async function deleteBranchContent(id: string) {
  await checkAuth();

  await prisma.branchContent.delete({ where: { id } });

  revalidatePath(`/branch/[slug]`, "page");
  revalidatePath(`/admin/branches`, "page");
}

// Hero
export async function updateHero(id: string, data: { headline: string, subheading: string, bgImageUrl: string | null }) {
  await checkAuth();
  await prisma.hero.update({ where: { id }, data });
  revalidatePath("/");
}

export async function createHero(data: { headline: string, subheading: string, bgImageUrl: string | null }) {
  await checkAuth();
  await prisma.hero.create({ data });
  revalidatePath("/");
}

// Announcements
export async function createAnnouncement(data: { title: string, content: string }) {
  await checkAuth();
  await prisma.announcement.create({ data });
  revalidatePath("/");
}

export async function deleteAnnouncement(id: string) {
  await checkAuth();
  await prisma.announcement.delete({ where: { id } });
  revalidatePath("/");
}
