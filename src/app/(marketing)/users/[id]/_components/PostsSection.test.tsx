import { render, screen, fireEvent } from "@testing-library/react";
import PostsSection from "./PostsSection";

describe("PostsSection", () => {
  const mockPosts = [
    {
      id: 1,
      title: "B Post",
      body: "Body for B post",
    },
    {
      id: 2,
      title: "A Post",
      body: "Body for A post",
    },
  ];

  it("should render correctly", () => {
    const { container } = render(
      <PostsSection posts={mockPosts} isLoading={false} />,
    );

    expect(screen.getByText("Posts (2)")).toBeInTheDocument();
    expect(screen.getByText("B Post")).toBeInTheDocument();
    expect(screen.getByText("A Post")).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it("should render empty state", () => {
    const { container } = render(<PostsSection posts={[]} isLoading={false} />);

    expect(screen.getByText("No posts available")).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it("should return null when loading", () => {
    const { container } = render(<PostsSection posts={mockPosts} isLoading />);

    expect(container.firstChild).toBeNull();
  });

  it("should expand post when clicked", () => {
    render(<PostsSection posts={mockPosts} isLoading={false} />);

    fireEvent.click(screen.getByText("B Post"));

    expect(screen.getAllByText("Body for B post")).toHaveLength(1);
  });
});
