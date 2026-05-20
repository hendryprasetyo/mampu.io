import { render } from "@testing-library/react";
import { UserListHeader } from "./UserListHeader";

describe("UserListHeader", () => {
  const mockProps = {
    search: "john",
    onSearchChange: jest.fn(),
    isRefetching: false,
    isLoading: false,
  };

  it("should render correctly", () => {
    const { container } = render(<UserListHeader {...mockProps} />);
    expect(container).toMatchSnapshot();
  });

  it("should render loading state (refetching spinner)", () => {
    const { container } = render(
      <UserListHeader {...mockProps} isRefetching={true} />,
    );

    expect(container).toMatchSnapshot();
  });

  it("should disable input when loading", () => {
    const { container } = render(
      <UserListHeader {...mockProps} isLoading={true} />,
    );

    expect(container).toMatchSnapshot();
  });
});
