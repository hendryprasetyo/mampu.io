import { render } from "@testing-library/react";
import TodosLoading from "./TodosLoading";

describe("TodosLoading", () => {
  it("should render correctly", () => {
    const { container } = render(<TodosLoading />);

    expect(container).toMatchSnapshot();
  });

  it("should render 5 loading items", () => {
    const { container } = render(<TodosLoading />);

    const skeletonItems = container.querySelectorAll(".h-12");

    expect(skeletonItems).toHaveLength(5);
  });

  it("should render title skeleton", () => {
    const { container } = render(<TodosLoading />);

    const titleSkeleton = container.querySelector(".h-6.w-24");

    expect(titleSkeleton).toBeInTheDocument();
  });
});
