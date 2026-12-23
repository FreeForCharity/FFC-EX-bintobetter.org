import Image from "next/image";

export type GridPhoto = { src: string; alt: string };

/**
 * The programme pages' photo galleries: two columns on phones, three from `sm`.
 *
 * Bounce Back, Eco-Filament and Tech to Treasure each had their own copy of
 * this grid, and the copies had drifted apart only by accident: square corners
 * where every card on the site is `rounded-md`, no hover state, and intrinsic
 * sizes that disagreed with the boxes they were cropped into. One component
 * keeps the three in step.
 *
 * Every tile in a grid shares one aspect ratio, so rows line up whatever the
 * source photos are; `object-cover` does the cropping. The hover zoom is a
 * transform on the image inside a clipped frame, so nothing around it moves,
 * and the global reduced-motion rule shortens it to nothing.
 */
export function PhotoGrid({
  photos,
  aspect = "portrait",
  tone = "light",
  className = "",
}: {
  photos: GridPhoto[];
  /** portrait = 3:4, landscape = 4:3. */
  aspect?: "portrait" | "landscape";
  /** Border colour for the band the grid sits on. */
  tone?: "light" | "dark";
  className?: string;
}) {
  const ratio = aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";
  const frame =
    tone === "dark"
      ? "border-paper/15 bg-paper/5 group-hover:border-paper/30"
      : "border-ink/10 bg-ink/5 group-hover:border-ink/25";

  return (
    <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 ${className}`}>
      {photos.map((photo) => (
        <li key={photo.src} className="group">
          <div
            className={`relative ${ratio} overflow-hidden rounded-md border transition-colors duration-200 ${frame}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1152px) 360px, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-300 ease-[var(--ease-out-hover)] group-hover:scale-[1.04]"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
