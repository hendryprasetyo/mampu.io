import { render, screen } from "@testing-library/react";
import Index, { generateMetadata } from "./page";

jest.mock("./_components/HomePage", () => ({
  __esModule: true,

  default: () => <div>Mocked HomePage</div>,
}));

describe("App Page", () => {
  it("should render HomePage component", () => {
    render(<Index />);

    expect(screen.getByText("Mocked HomePage")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(<Index />);

    expect(container).toMatchSnapshot();
  });

  describe("generateMetadata", () => {
    it("should return correct metadata", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Home Page",

        description: "Description Home Page",

        openGraph: {
          title: "Home Page",

          description: "Description Home Page",

          type: "website",

          images: [
            {
              url: "/og-image.png",
              width: 1200,
              height: 630,
            },
          ],
        },

        twitter: {
          card: "summary_large_image",

          title: "Home Page",

          description: "Description Home Page",
        },
      });
    });
  });
});
