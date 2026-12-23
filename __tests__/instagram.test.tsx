import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { InstagramEmbeds } from "@/components/ui/InstagramEmbeds";
import {
  instagramPosts,
  instagramEmbedUrl,
  instagramPostUrl,
} from "@/content/instagram";
import { cookiePolicy } from "@/content/legal";

/**
 * The cookie policy says nothing third-party loads unless the visitor asks.
 * These pin the half of that promise that lives in code: no frame exists until
 * the click, and the policy text discloses the exception.
 */
describe("Instagram embeds", () => {
  it("renders text previews and no frame until the visitor asks", () => {
    const { container } = render(<InstagramEmbeds posts={instagramPosts} />);

    expect(container.querySelector("iframe")).toBeNull();
    for (const post of instagramPosts) {
      expect(screen.getByText(post.excerpt, { exact: false })).toBeInTheDocument();
    }
  });

  it("loads one Instagram embed per post after the click", () => {
    const { container } = render(<InstagramEmbeds posts={instagramPosts} />);

    fireEvent.click(screen.getByRole("button", { name: /show posts from instagram/i }));

    // Focus follows the click to the posts instead of falling to <body>.
    expect(screen.getByRole("region", { name: "Instagram posts" })).toHaveFocus();

    const frames = [...container.querySelectorAll("iframe")];
    expect(frames.map((f) => f.getAttribute("src"))).toEqual(
      instagramPosts.map(instagramEmbedUrl)
    );
    for (const frame of frames) {
      expect(frame.getAttribute("src")).toMatch(/^https:\/\/www\.instagram\.com\//);
      expect(frame).toHaveAttribute("title");
    }
  });

  it("resizes only the embed Instagram measured, and ignores anything else", () => {
    const { container } = render(<InstagramEmbeds posts={instagramPosts} />);
    fireEvent.click(screen.getByRole("button", { name: /show posts from instagram/i }));
    const [first, second] = [...container.querySelectorAll("iframe")];
    const initial = second.style.height;

    const send = (data: unknown, origin: string, source: Window | null) =>
      act(() => {
        window.dispatchEvent(new MessageEvent("message", { data, origin, source }));
      });
    const measure = (height: unknown) => JSON.stringify({ type: "MEASURE", details: { height } });

    // Ignored: wrong origin, a source that is not this frame, malformed or
    // unrelated payloads, and heights that are not positive numbers.
    send(measure(900), "https://evil.example", first.contentWindow);
    send(measure(900), "https://www.instagram.com", window);
    send("not json", "https://www.instagram.com", first.contentWindow);
    send(JSON.stringify({ type: "OTHER", details: { height: 900 } }), "https://www.instagram.com", first.contentWindow);
    send(measure(-5), "https://www.instagram.com", first.contentWindow);
    send(measure("tall"), "https://www.instagram.com", first.contentWindow);
    expect(first.style.height).toBe(initial);

    // Accepted: Instagram's MEASURE for this frame, as a string or an object.
    send(measure(731), "https://www.instagram.com", first.contentWindow);
    expect(first.style.height).toBe("731px");
    send({ type: "MEASURE", details: { height: 640 } }, "https://www.instagram.com", first.contentWindow);
    expect(first.style.height).toBe("640px");
    // ...and only that frame.
    expect(second.style.height).toBe(initial);
  });

  it("builds post and embed URLs for both posts and reels", () => {
    expect(instagramPostUrl({ code: "abc", kind: "p", date: "", excerpt: "" })).toBe(
      "https://www.instagram.com/p/abc/"
    );
    expect(instagramEmbedUrl({ code: "abc", kind: "reel", date: "", excerpt: "" })).toBe(
      "https://www.instagram.com/reel/abc/embed/"
    );
  });

  it("is disclosed in the cookie policy", () => {
    expect(cookiePolicy.body.join(" ")).toMatch(/Instagram/);
  });
});
