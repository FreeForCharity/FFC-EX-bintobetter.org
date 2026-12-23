import { render, screen, fireEvent, waitFor, act, within } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { MailtoCopy, parseMailto } from "@/components/ui/MailtoCopy";
import { site } from "@/content/site";

// Same clipboard hygiene as emailactions.test.tsx: put the real descriptor back
// so a fake clipboard cannot leak into later test files.
const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");

function stubClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
    writable: true,
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  if (originalClipboard) {
    Object.defineProperty(navigator, "clipboard", originalClipboard);
  } else {
    delete (navigator as { clipboard?: unknown }).clipboard;
  }
});

describe("parseMailto", () => {
  it("splits the address from an encoded subject", () => {
    expect(
      parseMailto(`mailto:${site.email}?subject=${encodeURIComponent("Partnership Inquiry")}`)
    ).toEqual({ address: site.email, subject: "Partnership Inquiry" });
  });

  it("returns no subject for a bare address", () => {
    expect(parseMailto(`mailto:${site.email}`)).toEqual({ address: site.email, subject: null });
  });

  it("ignores anything that is not a mailto: link", () => {
    expect(parseMailto("https://bintobetter.org")).toBeNull();
    expect(parseMailto("mailto:")).toBeNull();
  });
});

describe("MailtoCopy", () => {
  function renderWithLink(href: string) {
    render(
      <>
        <a href={href}>Write to us</a>
        <MailtoCopy />
      </>
    );
    return screen.getByRole("link", { name: "Write to us" });
  }

  it("copies the address instead of following the mailto: link", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    stubClipboard(writeText);
    const link = renderWithLink(`mailto:${site.email}?subject=Hello%20there`);

    const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    await act(async () => {
      link.dispatchEvent(event);
    });

    expect(event.defaultPrevented).toBe(true);
    expect(writeText).toHaveBeenCalledWith(site.email);
  });

  it("pops up a Copied! confirmation with the subject to use", async () => {
    stubClipboard(vi.fn().mockResolvedValue(undefined));
    const link = renderWithLink(`mailto:${site.email}?subject=Hello%20there`);

    fireEvent.click(link);

    const toast = await screen.findByTestId("mailto-toast");
    expect(toast).toHaveTextContent("Copied!");
    expect(toast).toHaveTextContent(site.email);
    expect(toast).toHaveTextContent("Hello there");
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(`${site.email} copied`)
    );
  });

  it("shows the address to copy by hand when the clipboard is blocked", async () => {
    stubClipboard(vi.fn().mockRejectedValue(new Error("blocked")));
    // jsdom has no execCommand, so the fallback fails too.
    const link = renderWithLink(`mailto:${site.email}`);

    fireEvent.click(link);

    const toast = await screen.findByTestId("mailto-toast");
    expect(toast).not.toHaveTextContent("Copied!");
    expect(toast).toHaveTextContent(site.email);
    // It stays up, exposed and closable, so the address can be selected.
    expect(toast).not.toHaveAttribute("aria-hidden");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByTestId("mailto-toast")).toBeNull();
  });

  it("renders inside an open dialog when the link is in one", async () => {
    stubClipboard(vi.fn().mockResolvedValue(undefined));
    render(
      <>
        <dialog open data-testid="gate">
          <a href={`mailto:${site.email}`}>Ask a guardian</a>
        </dialog>
        <MailtoCopy />
      </>
    );

    fireEvent.click(screen.getByRole("link", { name: "Ask a guardian" }));

    const toast = await screen.findByTestId("mailto-toast");
    expect(screen.getByTestId("gate")).toContainElement(toast);
    await waitFor(() =>
      expect(within(screen.getByTestId("gate")).getByRole("status")).toHaveTextContent(
        `${site.email} copied`
      )
    );
  });

  it("leaves ordinary links alone", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    stubClipboard(writeText);
    const link = renderWithLink("/get-involved");

    const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    await act(async () => {
      link.dispatchEvent(event);
    });

    expect(writeText).not.toHaveBeenCalled();
    expect(screen.queryByTestId("mailto-toast")).toBeNull();
  });
});
