import { render, screen, fireEvent } from "@testing-library/react";
import ContactSection from "./ContactSection";
import { Mail } from "lucide-react";

describe("ContactSection", () => {
  const writeTextMock = jest.fn();

  beforeAll(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: writeTextMock,
      },
    });
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render correctly", () => {
    const { container } = render(
      <ContactSection label="Email" value="john@example.com" icon={Mail} />,
    );

    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("john@example.com")).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it("should render external link correctly", () => {
    const { container } = render(
      <ContactSection
        label="Website"
        value="example.com"
        icon={Mail}
        external
        href="https://example.com"
      />,
    );

    const link = screen.getByRole("link");

    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");

    expect(container).toMatchSnapshot();
  });

  it("should render internal link correctly", () => {
    const { container } = render(
      <ContactSection
        label="Email"
        value="john@example.com"
        icon={Mail}
        href="mailto:john@example.com"
      />,
    );

    const link = screen.getByRole("link");

    expect(link).toHaveAttribute("href", "mailto:john@example.com");

    expect(container).toMatchSnapshot();
  });

  it("should copy value to clipboard", () => {
    render(
      <ContactSection
        label="Email"
        value="john@example.com"
        icon={Mail}
        copyable
      />,
    );

    const button = screen.getByTitle("Copy to clipboard");

    fireEvent.click(button);

    expect(writeTextMock).toHaveBeenCalledWith("john@example.com");
  });

  it("should show check icon after copied", () => {
    render(
      <ContactSection
        label="Email"
        value="john@example.com"
        icon={Mail}
        copyable
      />,
    );

    const button = screen.getByTitle("Copy to clipboard");

    fireEvent.click(button);

    expect(writeTextMock).toHaveBeenCalled();
  });
});
