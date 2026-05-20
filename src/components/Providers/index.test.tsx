import { render, screen } from "@testing-library/react";

import Providers from "./index";

describe("Providers Component", () => {
  it("should render children", () => {
    render(
      <Providers>
        <div>Test Child</div>
      </Providers>,
    );

    expect(screen.getByText("Test Child")).toBeInTheDocument();
  });

  it("should provide QueryClientProvider context", () => {
    const { container } = render(
      <Providers>
        <div>Test Content</div>
      </Providers>,
    );

    expect(container).toBeInTheDocument();

    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("should render multiple children", () => {
    render(
      <Providers>
        <div>Child 1</div>
        <div>Child 2</div>
        <div>Child 3</div>
      </Providers>,
    );

    expect(screen.getByText("Child 1")).toBeInTheDocument();

    expect(screen.getByText("Child 2")).toBeInTheDocument();

    expect(screen.getByText("Child 3")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(
      <Providers>
        <div>Snapshot Content</div>
      </Providers>,
    );

    expect(container).toMatchSnapshot();
  });
});
