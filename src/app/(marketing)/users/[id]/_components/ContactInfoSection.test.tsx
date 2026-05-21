import { render, screen } from "@testing-library/react";
import ContactInfoSection from "./ContactInfoSection";

jest.mock("./ContactSection", () => ({
  __esModule: true,
  default: ({ label, value }: { label: string; value: string }) => (
    <div data-testid="contact-section">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  ),
}));

describe("ContactInfoSection", () => {
  const mockUser = {
    email: "john@example.com",
    phone: "08123456789",
    website: "example.com",
    company: {
      name: "OpenAI",
    },
    address: {
      city: "Jakarta",
    },
  };

  it("should render all contact sections", () => {
    render(<ContactInfoSection user={mockUser} />);

    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("john@example.com")).toBeInTheDocument();

    expect(screen.getByText("Phone")).toBeInTheDocument();
    expect(screen.getByText("08123456789")).toBeInTheDocument();

    expect(screen.getByText("Website")).toBeInTheDocument();
    expect(screen.getByText("example.com")).toBeInTheDocument();

    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByText("OpenAI")).toBeInTheDocument();

    expect(screen.getByText("City")).toBeInTheDocument();
    expect(screen.getByText("Jakarta")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(<ContactInfoSection user={mockUser} />);

    expect(container).toMatchSnapshot();
  });

  it("should not render empty contact info", () => {
    render(
      <ContactInfoSection
        user={{
          email: "john@example.com",
        }}
      />,
    );

    expect(screen.getByText("Email")).toBeInTheDocument();

    expect(screen.queryByText("Phone")).not.toBeInTheDocument();
    expect(screen.queryByText("Website")).not.toBeInTheDocument();
    expect(screen.queryByText("Company")).not.toBeInTheDocument();
    expect(screen.queryByText("City")).not.toBeInTheDocument();
  });

  it("should render only available contact sections", () => {
    render(
      <ContactInfoSection
        user={{
          website: "openai.com",
          address: {
            city: "Bandung",
          },
        }}
      />,
    );

    expect(screen.getByText("Website")).toBeInTheDocument();
    expect(screen.getByText("openai.com")).toBeInTheDocument();

    expect(screen.getByText("City")).toBeInTheDocument();
    expect(screen.getByText("Bandung")).toBeInTheDocument();

    expect(screen.queryByText("Email")).not.toBeInTheDocument();
    expect(screen.queryByText("Phone")).not.toBeInTheDocument();
  });
});
