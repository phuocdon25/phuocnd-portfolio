import type { Metadata } from "next";
import { connection } from "next/server";
import Section from "@/components/Section";
import HobbyGallery from "@/components/HobbyGallery";
import { getHobbyPhotos } from "@/lib/hobbies";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return { title: `${dict.hobbiesTitle} - ${dict.profile.name}` };
}

export default async function HobbiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  await connection();
  const photos = await getHobbyPhotos();
  return (
    <Section id="hobbies" title={dict.hobbiesTitle} eyebrow={dict.editorial.hobbyNote}>
      <p className="hobbies-description">{dict.hobbies.description}</p>
      {photos.length ? <HobbyGallery photos={photos} labels={dict.hobbies} /> : (
        <div className="hobbies-empty">
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8" cy="8" r="2" /><path d="m3 17 5-5 4 4 4-7 5 8" /></svg>
          <h2>{dict.hobbies.emptyTitle}</h2>
          <p>{dict.hobbies.emptyText}</p>
        </div>
      )}
    </Section>
  );
}
