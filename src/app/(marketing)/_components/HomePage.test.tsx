import { render, screen } from "@testing-library/react";
import HomePage from "./HomePage";

describe("HomePage Component", () => {
  it("should render heading", () => {
    render(<HomePage />);

    expect(screen.getByText("User Operations")).toBeInTheDocument();

    expect(screen.getByText("Dashboard Workspace")).toBeInTheDocument();
  });

  it("should render description", () => {
    render(<HomePage />);

    expect(
      screen.getByText(/A responsive user management workspace/i),
    ).toBeInTheDocument();
  });

  it("should render action buttons", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("link", {
        name: "Explore Users",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "View API Source",
      }),
    ).toBeInTheDocument();
  });

  it("should render feature cards", () => {
    render(<HomePage />);

    expect(screen.getByText("User Insights")).toBeInTheDocument();

    expect(screen.getByText("Advanced Filtering")).toBeInTheDocument();

    expect(screen.getByText("Responsive Experience")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(<HomePage />);

    expect(container).toMatchSnapshot();
  });
});
