import { fireEvent, render, screen } from "@testing-library/react";
import { AlertCircle } from "lucide-react";
import { ErrorSection } from "./Error";

describe("ErrorSection", () => {
  it("should render default content", () => {
    render(<ErrorSection />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();

    expect(
      screen.getByText("An unexpected error occurred. Please try again."),
    ).toBeInTheDocument();
  });

  it("should render custom title and description", () => {
    render(
      <ErrorSection
        title="Custom Error"
        description="Custom error description"
      />,
    );

    expect(screen.getByText("Custom Error")).toBeInTheDocument();

    expect(screen.getByText("Custom error description")).toBeInTheDocument();
  });

  it("should render primary button", () => {
    const handleClick = jest.fn();

    render(
      <ErrorSection
        button={{
          label: "Retry",
          onClick: handleClick,
        }}
      />,
    );

    const button = screen.getByRole("button", {
      name: "Retry",
    });

    expect(button).toBeInTheDocument();

    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should render secondary button", () => {
    const handleClick = jest.fn();

    render(
      <ErrorSection
        secondaryButton={{
          label: "Cancel",
          onClick: handleClick,
        }}
      />,
    );

    const button = screen.getByRole("button", {
      name: "Cancel",
    });

    expect(button).toBeInTheDocument();

    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("should render both buttons", () => {
    render(
      <ErrorSection
        button={{
          label: "Retry",
          onClick: jest.fn(),
        }}
        secondaryButton={{
          label: "Dismiss",
          onClick: jest.fn(),
        }}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: "Retry",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Dismiss",
      }),
    ).toBeInTheDocument();
  });

  it("should disable button when disabled is true", () => {
    render(
      <ErrorSection
        button={{
          label: "Retry",
          onClick: jest.fn(),
          disabled: true,
        }}
      />,
    );

    const button = screen.getByRole("button", {
      name: "Retry",
    });

    expect(button).toBeDisabled();
  });

  it("should render custom icon", () => {
    render(<ErrorSection icon={AlertCircle} title="Alert Error" />);

    expect(screen.getByText("Alert Error")).toBeInTheDocument();

    const svg = document.querySelector("svg");

    expect(svg).toBeInTheDocument();
  });

  it("should apply warning variant classes", () => {
    render(<ErrorSection variant="warning" title="Warning Error" />);

    const title = screen.getByText("Warning Error");

    expect(title).toHaveClass("text-orange-500");
  });

  it("should apply critical variant classes", () => {
    render(<ErrorSection variant="critical" title="Critical Error" />);

    const title = screen.getByText("Critical Error");

    expect(title).toHaveClass("text-destructive");
  });

  it("should render default icon when no icon provided", () => {
    render(<ErrorSection />);

    const svg = document.querySelector("svg");

    expect(svg).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(
      <ErrorSection
        variant="warning"
        title="Snapshot Error"
        description="Snapshot description"
        button={{
          label: "Retry",
          onClick: jest.fn(),
        }}
      />,
    );

    expect(container).toMatchSnapshot();
  });
});
