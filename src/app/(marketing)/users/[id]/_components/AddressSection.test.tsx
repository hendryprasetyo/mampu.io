import { render, screen } from "@testing-library/react";
import AddressSection from "./AddressSection";

describe("AddressSection", () => {
  const mockAddress = {
    street: "Kulas Light",
    city: "Gwenborough",
    zipcode: "92998-3874",
    geo: {
      lat: "-37.3159",
      lng: "81.1496",
    },
  };

  it("should render address information correctly", () => {
    render(<AddressSection address={mockAddress} />);

    expect(screen.getByText("Location")).toBeInTheDocument();
    expect(screen.getByText("Kulas Light")).toBeInTheDocument();
    expect(screen.getByText("Gwenborough")).toBeInTheDocument();
    expect(screen.getByText("92998-3874")).toBeInTheDocument();
    expect(screen.getByText("-37.3159, 81.1496")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    const { container } = render(<AddressSection address={mockAddress} />);

    expect(container).toMatchSnapshot();
  });

  it("should not render optional fields when empty", () => {
    render(
      <AddressSection
        address={{
          city: "Jakarta",
        }}
      />,
    );

    expect(screen.getByText("Jakarta")).toBeInTheDocument();

    expect(screen.queryByText("Street")).not.toBeInTheDocument();
    expect(screen.queryByText("Zip Code")).not.toBeInTheDocument();
    expect(screen.queryByText("Coordinates")).not.toBeInTheDocument();
  });
});
