import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/content/site";

describe("whatsappLink", () => {
  it("opens a chat with the Capacitar number (66) 3022-6170", () => {
    expect(whatsappLink("Olá")).toBe("https://wa.me/556630226170?text=Ol%C3%A1");
  });
});
