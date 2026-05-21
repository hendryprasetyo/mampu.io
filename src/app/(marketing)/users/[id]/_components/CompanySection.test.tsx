import { render, screen } from "@testing-library/react";
import CompanySection from "./CompanySection";

describe("CompanySection", () => {
  const mockCompany = {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered client-server neural-net",
    bs: "harness real-time e-markets",
  };

  it("should render company information correctly", () => {
    render(<CompanySection company={mockCompany} />);

    expect(screen.getByText("Company Information")).toBeInTheDocument();

    expect(screen.getByText("Romaguera-Crona")).toBeInTheDocument();

    expect(
      screen.getByText('"Multi-layered client-server neural-net"'),
    ).toBeInTheDocument();

    expect(screen.getByText("harness real-time e-markets")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(<CompanySection company={mockCompany} />);

    expect(container).toMatchSnapshot();
  });

  it("should not render optional fields when empty", () => {
    render(
      <CompanySection
        company={{
          name: "OpenAI",
        }}
      />,
    );

    expect(screen.getByText("OpenAI")).toBeInTheDocument();

    expect(screen.queryByText("Catchphrase")).not.toBeInTheDocument();

    expect(screen.queryByText("Business")).not.toBeInTheDocument();
  });
});
