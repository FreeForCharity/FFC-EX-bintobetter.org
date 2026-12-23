import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  id,
  continues = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /**
   * Set on a section that follows another section on the same background.
   *
   * Every section pads top and bottom so that a change of background has room
   * on both sides of the seam. When two sections share a background there is
   * no seam to frame, and the two paddings stack into one 128–192px empty
   * band: twice the gap the rest of the site uses between blocks, and on a
   * phone it reads as the end of the page. A continuing section drops its top
   * padding, so the previous section's bottom padding becomes the single gap
   * between them, the same rhythm as everywhere else.
   */
  continues?: boolean;
}) {
  const padding = continues ? "pb-16 sm:pb-24" : "py-16 sm:py-24";
  return (
    <section id={id} className={`${padding} ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
}
