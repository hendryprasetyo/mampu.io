import { render, screen } from "@testing-library/react";
import HeroSection from "./HeroSection";

describe("HeroSection", () => {
  const mockProps = {
    user: {
      name: "John Doe",
      username: "johndoe",
      website: "johndoe.dev",
    },
    postsCount: 12,
    completedTodos: 8,
    pendingTodos: 4,
  };

  it("should render user information correctly", () => {
    const { container } = render(<HeroSection {...mockProps} />);

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("@johndoe")).toBeInTheDocument();
    expect(screen.getByText("johndoe.dev")).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it("should render activity stats correctly", () => {
    render(<HeroSection {...mockProps} />);

    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();

    expect(screen.getByText("Posts")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("should render first character avatar", () => {
    render(<HeroSection {...mockProps} />);

    expect(screen.getByText("J")).toBeInTheDocument();
  });

  it("should not render website section when website is empty", () => {
    render(
      <HeroSection
        {...mockProps}
        user={{
          ...mockProps.user,
          website: "",
        }}
      />,
    );

    expect(screen.queryByText("johndoe.dev")).not.toBeInTheDocument();
  });
});
