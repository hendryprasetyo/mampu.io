import { render, screen, fireEvent } from "@testing-library/react";

import { Search } from "lucide-react";
import { EmptySection } from "./Empty";

describe("EmptySection", () => {
  it("should render default content", () => {
    render(<EmptySection />);

    expect(screen.getByText("No Data Available")).toBeInTheDocument();

    expect(
      screen.getByText("There is currently no data to display."),
    ).toBeInTheDocument();
  });

  it("should render custom title and description", () => {
    render(
      <EmptySection title="Custom Title" description="Custom Description" />,
    );

    expect(screen.getByText("Custom Title")).toBeInTheDocument();

    expect(screen.getByText("Custom Description")).toBeInTheDocument();
  });

  it("should render primary button", () => {
    const handleClick = jest.fn();

    render(
      <EmptySection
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
      <EmptySection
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
      <EmptySection
        button={{
          label: "Save",
          onClick: jest.fn(),
        }}
        secondaryButton={{
          label: "Cancel",
          onClick: jest.fn(),
        }}
      />,
    );

    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  });

  it("should disable button when disabled is true", () => {
    render(
      <EmptySection
        button={{
          label: "Submit",
          onClick: jest.fn(),
          disabled: true,
        }}
      />,
    );

    const button = screen.getByRole("button", {
      name: "Submit",
    });

    expect(button).toBeDisabled();
  });

  it("should render custom icon", () => {
    render(<EmptySection icon={Search} title="Search Empty" />);

    expect(screen.getByText("Search Empty")).toBeInTheDocument();

    const svg = document.querySelector("svg");

    expect(svg).toBeInTheDocument();
  });

  it("should apply variant classes", () => {
    render(<EmptySection variant="red" title="Error Empty" />);

    const title = screen.getByText("Error Empty");

    expect(title).toHaveClass("text-destructive");
  });

  it("should render default icon when no icon provided", () => {
    render(<EmptySection />);

    const svg = document.querySelector("svg");

    expect(svg).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(
      <EmptySection
        variant="green"
        title="Snapshot Test"
        description="Snapshot Description"
        button={{
          label: "Action",
          onClick: jest.fn(),
        }}
      />,
    );

    expect(container).toMatchSnapshot();
  });
});
