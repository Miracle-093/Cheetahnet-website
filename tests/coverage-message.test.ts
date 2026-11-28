import { describe, expect, it } from "vitest";
import { buildCoverageMessage } from "@/components/coverage-checker";

describe("buildCoverageMessage", () => {
  it("includes location and package details", () => {
    const message = buildCoverageMessage({ area: "Ntinda", street: "Kira Road", landmark: "Near the market", packageId: "elite-pro" });

    expect(message).toContain("Ntinda");
    expect(message).toContain("Kira Road");
    expect(message).toContain("Near the market");
    expect(message).toContain("Elite Pro — 50 Mbps");
  });
});
