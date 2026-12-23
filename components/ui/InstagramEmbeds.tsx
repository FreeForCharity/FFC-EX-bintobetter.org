"use client";

import { useEffect, useRef, useState } from "react";
import {
  instagramEmbedUrl,
  instagramPostUrl,
  type InstagramPost,
} from "@/content/instagram";
import { site } from "@/content/site";

/**
 * A row of Instagram posts, embedded on request.
 *
 * Instagram's embed is a frame served by Instagram, and Instagram sets its own
 * cookies inside it. This site's privacy policy promises that nothing third
 * party loads unless the visitor asks for it (see cookiePolicy in
 * content/legal.ts and the tripwire in __tests__/legal.test.tsx). So each post
 * first renders as a plain preview (date, opening of the caption, a link) and
 * the real embed is only created when the visitor clicks "Show posts". This is
 * also the only component on the site allowed to render a frame.
 *
 * Embeds are sized from Instagram's own "MEASURE" postMessage, so they grow to
 * fit the post instead of cropping it or leaving a gap.
 */

const DEFAULT_HEIGHT = 560;
const INSTAGRAM_ORIGIN = "https://www.instagram.com";

function readHeight(data: unknown): number | null {
  try {
    const message = typeof data === "string" ? JSON.parse(data) : data;
    if (
      message &&
      typeof message === "object" &&
      (message as { type?: unknown }).type === "MEASURE"
    ) {
      const height = Number((message as { details?: { height?: unknown } }).details?.height);
      return Number.isFinite(height) && height > 0 ? height : null;
    }
  } catch {
    // Not one of Instagram's messages.
  }
  return null;
}

function Embed({ post }: { post: InstagramPost }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(DEFAULT_HEIGHT);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== INSTAGRAM_ORIGIN) return;
      if (event.source !== frame.current?.contentWindow) return;
      const next = readHeight(event.data);
      if (next) setHeight(next);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame}
      src={instagramEmbedUrl(post)}
      title={`Instagram post from ${post.date}`}
      loading="lazy"
      scrolling="no"
      allowFullScreen
      className="block w-full rounded-md border border-ink/10 bg-white"
      style={{ height }}
    />
  );
}

function Preview({ post }: { post: InstagramPost }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-ink/10 bg-paper p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-sage">
        {post.kind === "reel" ? "Reel" : "Post"} · {post.date}
      </p>
      <p className="mt-4 flex-1 text-base leading-relaxed text-ink/75">
        &ldquo;{post.excerpt}&rdquo;
      </p>
      <a
        href={instagramPostUrl(post)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Open on Instagram
      </a>
    </article>
  );
}

export function InstagramEmbeds({ posts }: { posts: InstagramPost[] }) {
  const [loaded, setLoaded] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  // The button that loaded the posts disappears with the click, so focus would
  // otherwise fall back to <body>. Move it to the posts it just revealed.
  useEffect(() => {
    if (loaded) grid.current?.focus();
  }, [loaded]);

  return (
    <div>
      <div
        ref={grid}
        tabIndex={-1}
        role="region"
        aria-label="Instagram posts"
        className="grid items-start gap-6 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:grid-cols-3"
      >
        {posts.map((post) =>
          loaded ? (
            <Embed key={post.code} post={post} />
          ) : (
            <Preview key={post.code} post={post} />
          )
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {loaded ? null : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex items-center rounded-[3px] bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-[transform,translate,scale,filter] duration-200 ease-[var(--ease-out-hover)] hover:-translate-y-[1px] hover:brightness-125 active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Show posts from Instagram
          </button>
        )}
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Follow @_bintobetter
        </a>
      </div>
      {loaded ? null : (
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-ink/70">
          Posts load from Instagram, which may set its own cookies once you show
          them. Nothing loads from Instagram until you click.
        </p>
      )}
    </div>
  );
}
