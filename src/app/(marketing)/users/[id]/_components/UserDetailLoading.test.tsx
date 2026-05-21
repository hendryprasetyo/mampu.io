import { render, screen } from "@testing-library/react";
import UserDetailLoading from "./UserDetailLoading";

describe("UserDetailLoading", () => {
  it("should render loading skeleton", () => {
    const { container } = render(<UserDetailLoading />);

    expect(container).toBeInTheDocument();

    expect(screen.getAllByRole("generic").length).toBeGreaterThan(0);
  });

  it("should match snapshot", () => {
    const { container } = render(<UserDetailLoading />);

    expect(container).toMatchSnapshot();
  });
});
