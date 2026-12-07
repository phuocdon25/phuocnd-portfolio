import type { Dictionary } from "@/data/content.vi";
import AnimatedText from "./AnimatedText";
import GuitarGallery from "./GuitarGallery";

export default function Guitar({ dict }: { dict: Dictionary }) {
  const { guitar } = dict;
  return (
    <div>
      <h2 className="text-3xl font-semibold leading-relaxed md:text-4xl">
        {guitar.headingLines.map((l, i) => (
          <span key={i} className="block">
            <AnimatedText text={l} gradient delay={i * 200} />
          </span>
        ))}
      </h2>
      <p className="mt-4 mb-10 max-w-2xl text-base leading-8 text-muted">
        {guitar.description}
      </p>

      <GuitarGallery images={guitar.images} />
    </div>
  );
}
