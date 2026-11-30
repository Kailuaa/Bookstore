import { describe, it, expect } from "vitest";
import renderAbout from "../../src/view/pages/render-about";

describe("renderAbout", () => {
  it("should render the developer section", () => {
    const page = renderAbout();

    expect(page.querySelector(".about__developer")).not.toBeNull();
  });

  it("should display the developer name", () => {
    const page = renderAbout();
    const name = page.querySelector(".about__developer h3");

    expect(name?.textContent).toBe("Katrin");
  });

  it("should contain a GitHub profile link", () => {
    const page = renderAbout();
    const link = page.querySelector(".about__developer a");

    expect(link?.getAttribute("href")).toBe("https://github.com/Kailuaa");
  });
});
