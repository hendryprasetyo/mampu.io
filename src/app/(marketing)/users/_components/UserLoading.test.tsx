import { render } from "@testing-library/react";
import { UserLoading } from "./UserLoading";

describe("UserLoading", () => {
  it("should render correctly (default)", () => {
    const { container } = render(<UserLoading />);
    expect(container).toMatchSnapshot();
  });
});
