/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, fireEvent } from "@testing-library/react";
import { UserTable } from "./UserTable";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("next/link", () => {
  return ({ children }: any) => children;
});

const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    username: "john",
    email: "john@mail.com",
    website: "example.com",
  },
  {
    id: 2,
    name: "Jane Doe",
    username: "jane",
    email: "jane@mail.com",
    website: "https://test.com",
  },
];

describe("UserTable", () => {
  it("should render correctly", () => {
    const { container } = render(<UserTable users={mockUsers as any} />);

    expect(container).toMatchSnapshot();
  });

  it("should call onSort when name header clicked", () => {
    const onSort = jest.fn();

    const { getByRole } = render(
      <UserTable users={mockUsers as any} onSort={onSort} />,
    );

    const button = getByRole("button");
    fireEvent.click(button);

    expect(onSort).toHaveBeenCalled();
  });

  it("should render user data", () => {
    const { getByText } = render(<UserTable users={mockUsers as any} />);

    expect(getByText("John Doe")).toBeInTheDocument();
    expect(getByText("@john")).toBeInTheDocument();
    expect(getByText("john@mail.com")).toBeInTheDocument();
    expect(getByText("Jane Doe")).toBeInTheDocument();
  });
});
