import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Button } from "@/components/ui/Button";

describe("ui primitives", () => {
  it("Button renders a link to href with label", () => {
    render(<Button href="/donate">Donate</Button>);
    const link = screen.getByRole("link", { name: "Donate" });
    expect(link).toHaveAttribute("href", "/donate");
  });
  it("Button secondary variant applies outline styles", () => {
    render(<Button href="/x" variant="secondary">X</Button>);
    expect(screen.getByRole("link", { name: "X" }).className).toContain("border");
  });
});
