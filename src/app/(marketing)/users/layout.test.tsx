import { render, screen } from "@testing-library/react";
import Layout from "./layout";

describe("Layout Component", () => {
  it("should render children", () => {
    render(
      <Layout>
        <div>Test Layout Content</div>
      </Layout>,
    );

    expect(screen.getByText("Test Layout Content")).toBeInTheDocument();
  });

  it("should render main element", () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>,
    );

    const main = screen.getByRole("main");

    expect(main).toBeInTheDocument();
  });

  it("should apply layout classes", () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>,
    );

    const main = screen.getByRole("main");

    expect(main).toHaveClass("min-h-screen", "bg-white", "text-black");
  });

  it("should match snapshot", () => {
    const { container } = render(
      <Layout>
        <div>Snapshot Content</div>
      </Layout>,
    );

    expect(container).toMatchSnapshot();
  });
});
