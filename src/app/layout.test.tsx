import RootLayout, { metadata } from "./layout";

describe("RootLayout", () => {
  it("should have correct metadata", () => {
    expect(metadata).toEqual({
      title: "Hendry Task - MAMPU.IO",
      description: "Developed by Hendry Prasetyo",
    });
  });

  it("should return html structure", () => {
    const layout = RootLayout({
      children: "Test Content",
    });

    expect(layout).toBeDefined();
  });
});
