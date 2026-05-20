import { render, screen } from "@testing-library/react";
import Index, { generateMetadata } from "./page";

jest.mock("./_components/UserListPage", () => ({
  __esModule: true,

  default: () => <div>User List Page</div>,
}));

describe("User List Page", () => {
  it("should render UserListPage component", () => {
    render(<Index />);

    expect(screen.getByText("User List Page")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(<Index />);

    expect(container).toMatchSnapshot();
  });

  describe("generateMetadata", () => {
    it("should return correct metadata", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "User List Page",

        description: "Description User List Page",

        openGraph: {
          title: "User List Page",

          description: "Description User List Page",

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

          title: "User List Page",

          description: "Description User List Page",
        },
      });
    });
  });
});
