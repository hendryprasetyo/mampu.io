import { render } from "@testing-library/react";

import PostsLoading from "./PostsLoading";

describe("PostsLoading", () => {
  it("should render correctly", () => {
    const { container } = render(<PostsLoading />);

    expect(container).toMatchSnapshot();
  });

  it("should render 3 loading items", () => {
    const { container } = render(<PostsLoading />);

    const items = container.querySelectorAll(".border.rounded-lg.p-4");

    expect(items).toHaveLength(3);
  });

  it("should render title skeleton", () => {
    const { container } = render(<PostsLoading />);

    const titleSkeleton = container.querySelector(".h-6.w-24");

    expect(titleSkeleton).toBeInTheDocument();
  });
});
