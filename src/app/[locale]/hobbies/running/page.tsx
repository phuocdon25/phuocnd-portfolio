import { redirect } from "next/navigation";

export default async function RunningPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/hobbies`);
}
