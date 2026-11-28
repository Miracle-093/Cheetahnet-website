import { describe, expect, it } from "vitest";
import { buildInstallationMessage } from "@/components/installation-form";

describe("buildInstallationMessage", () => {
  it("includes the customer and installation details", () => {
    const message = buildInstallationMessage({
      fullName: "Amina N.", phone: "+256 700 000000", email: "amina@example.com",
      customerType: "home", location: "Kisaasi", landmark: "Near the market",
      packageId: "elite-pro", notes: "Saturday morning preferred",
    });

    expect(message).toContain("Amina N.");
    expect(message).toContain("+256 700 000000");
    expect(message).toContain("Kisaasi");
    expect(message).toContain("Elite Pro — 50 Mbps");
    expect(message).toContain("Saturday morning preferred");
  });
});
