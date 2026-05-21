/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, fireEvent } from "@testing-library/react";

import { TodosSection } from "./TodosSection";

describe("TodosSection", () => {
  const mockTodos = [
    {
      id: 1,
      title: "Write documentation",
      completed: true,
    },
    {
      id: 2,
      title: "Build feature",
      completed: false,
    },
  ];

  it("should render correctly", () => {
    const { container } = render(
      <TodosSection todos={mockTodos} isLoading={false} />,
    );

    expect(screen.getByText("Todos (2)")).toBeInTheDocument();
    expect(screen.getByText("Write documentation")).toBeInTheDocument();
    expect(screen.getByText("Build feature")).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it("should render empty state", () => {
    const { container } = render(<TodosSection todos={[]} isLoading={false} />);

    expect(screen.getByText("No todos available")).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it("should return null when loading", () => {
    const { container } = render(<TodosSection todos={mockTodos} isLoading />);

    expect(container.firstChild).toBeNull();
  });

  it("should filter completed todos", () => {
    render(<TodosSection todos={mockTodos} isLoading={false} />);

    fireEvent.click(screen.getByText(/completed/i));

    expect(screen.getByText("Write documentation")).toBeInTheDocument();
    expect(screen.queryByText("Build feature")).not.toBeInTheDocument();
  });

  it("should filter pending todos", () => {
    render(<TodosSection todos={mockTodos} isLoading={false} />);

    fireEvent.click(screen.getByText(/pending/i));

    expect(screen.getByText("Build feature")).toBeInTheDocument();
    expect(screen.queryByText("Write documentation")).not.toBeInTheDocument();
  });

  it("should sort todos ascending", () => {
    render(<TodosSection todos={mockTodos} isLoading={false} />);

    const sortButton = screen.getByRole("button", {
      name: /sort/i,
    });

    fireEvent.click(sortButton);

    const titles = screen.getAllByText(/documentation|feature/i);

    expect(titles[0]).toHaveTextContent("Build feature");
    expect(titles[1]).toHaveTextContent("Write documentation");
  });

  it("should sort todos descending", () => {
    render(<TodosSection todos={mockTodos} isLoading={false} />);

    const sortButton = screen.getByRole("button", {
      name: /sort/i,
    });

    fireEvent.click(sortButton);
    fireEvent.click(sortButton);

    const titles = screen.getAllByText(/documentation|feature/i);

    expect(titles[0]).toHaveTextContent("Write documentation");
    expect(titles[1]).toHaveTextContent("Build feature");
  });

  it("should show completed badge", () => {
    render(<TodosSection todos={mockTodos} isLoading={false} />);

    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  it("should show empty filtered state", () => {
    render(
      <TodosSection
        todos={[
          {
            id: 1,
            title: "Only completed",
            completed: true,
          },
        ]}
        isLoading={false}
      />,
    );

    fireEvent.click(screen.getByText(/pending/i));

    expect(screen.getByText("No pending todos")).toBeInTheDocument();
  });
});
