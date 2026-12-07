import type { Dictionary } from "@/data/content.vi";
import type { Locale } from "@/i18n/config";
import AnimatedText from "./AnimatedText";
import { icons } from "./icons";
import PhotoStrip from "./PhotoStrip";

function formatRaceDate(date: string, locale: Locale) {
  return new Date(date).toLocaleDateString(locale === "en" ? "en-US" : "vi-VN", {
    month: "long",
    year: "numeric",
  });
}

export default function Running({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const { running } = dict;
  return (
    <div>
      <h2 className="text-3xl font-semibold leading-relaxed md:text-4xl">
        {running.headingLines.map((l, i) => (
          <span key={i} className="block">
            <AnimatedText text={l} gradient delay={i * 200} />
          </span>
        ))}
      </h2>
      <p className="mt-4 mb-12 max-w-2xl leading-relaxed text-muted">
        {running.description}
      </p>

      <div className="relative space-y-8 border-l-2 border-border pl-8">
        {running.races.map((race, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[41px] top-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-primary bg-background text-primary">
              {icons.medal && <icons.medal width={14} height={14} />}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                {race.distance}
              </span>
              <time className="text-sm text-muted">
                {formatRaceDate(race.date, locale)}
              </time>
            </div>

            <p className="mt-1 text-lg font-semibold">{race.name}</p>

            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              {race.location && <span>{race.location}</span>}
              {race.result && (
                <span className="font-medium text-primary">{race.result}</span>
              )}
            </div>

            {race.images && <PhotoStrip images={race.images} />}
          </div>
        ))}
      </div>
    </div>
  );
}
