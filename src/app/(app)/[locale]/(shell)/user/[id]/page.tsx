import { getServerT } from "@/i18n/server";
import { fetchUserListings } from "@/services/listings";
import { fetchProfile } from "@/services/profile";
import type { AppLanguage, Listing, Profile } from "@/types/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { UserProfileView } from "./UserProfileView";

// Someone else's profile. Rendered on the server so an agency's page — its
// listings, contact links — arrives complete when shared. Like every app page
// it needs an account, and robots.txt keeps crawlers out of the app, so there
// is no per-profile robots rule.

type PageProps = {
  params: Promise<{ locale: string; id: string }>;
  // `from=reported`: an admin came from the reported users queue or a
  // user_reported notification, so the page offers dismiss / block.
  searchParams: Promise<{ from?: string }>;
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const getProfile = cache(async (id: string): Promise<Profile | null> => {
  if (!UUID_PATTERN.test(id)) return null;

  try {
    return await fetchProfile(id);
  } catch (error) {
    if ((error as { code?: string })?.code === "PGRST116") return null;
    throw error;
  }
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const profile = await getProfile(id);
  const t = getServerT(locale as AppLanguage);

  if (!profile || profile.isDeleted) {
    return { title: t("profile.userNotFoundTitle"), robots: { index: false } };
  }

  const name = profile.fullName?.trim() || profile.agencyName?.trim() || `@${profile.username}`;
  const description =
    profile.bio?.replace(/\s+/g, " ").trim().slice(0, 180) ||
    [profile.agencyName, profile.city].filter(Boolean).join(" · ") ||
    undefined;

  return {
    title: name,
    description,
    openGraph: {
      title: name,
      description,
      type: "profile",
      images: profile.avatarUrl ? [{ url: profile.avatarUrl }] : ["/favicon.png"],
    },
  };
}

export default async function UserProfilePage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { from } = await searchParams;
  const profile = await getProfile(id);

  // A deleted account leaves an empty placeholder profile behind; both it and
  // a profile that is gone altogether get this folder's not-found page.
  if (!profile || profile.isDeleted) {
    notFound();
  }

  // Listings are public, so they render with the page. "What you're looking
  // for" sets are readable by signed-in users only, so those load in the
  // browser with the visitor's session.
  const listings: Listing[] | null = await fetchUserListings(id).catch(() => null);

  return (
    <UserProfileView
      initialProfile={profile}
      initialListings={listings}
      fromReported={from === "reported"}
    />
  );
}
