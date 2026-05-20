import { render, screen, fireEvent } from "@testing-library/react";
import UserListPage from "./UserListPage";
import useUserListPage from "../hooks/useUserListPage";

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));
jest.mock("../hooks/useUserListPage");

const mockHook = {
  users: [],
  isLoading: false,
  isError: false,
  isRefetching: false,
  refetch: jest.fn(),

  search: "",
  debouncedSearch: "",
  handleSearchChange: jest.fn(),

  handleSort: jest.fn(),
  getSortIcon: jest.fn(() => "default"),

  page: 1,
  totalPages: 1,
  handlePageChange: jest.fn(),

  paginatedUsers: [],
};

describe("UserListPage", () => {
  beforeEach(() => {
    (useUserListPage as jest.Mock).mockReturnValue(mockHook);
  });

  it("should render empty state", () => {
    const { container } = render(<UserListPage />);
    expect(container).toMatchSnapshot();
  });

  it("should render loading state", () => {
    (useUserListPage as jest.Mock).mockReturnValue({
      ...mockHook,
      isLoading: true,
    });

    const { container } = render(<UserListPage />);
    expect(container).toMatchSnapshot();
  });

  it("should render error state", () => {
    (useUserListPage as jest.Mock).mockReturnValue({
      ...mockHook,
      isError: true,
    });

    const { container } = render(<UserListPage />);
    expect(container).toMatchSnapshot();
  });

  it("should render users list", () => {
    (useUserListPage as jest.Mock).mockReturnValue({
      ...mockHook,
      users: [
        {
          id: 1,
          name: "John Doe",
          username: "john",
          email: "john@mail.com",
          website: "example.com",
        },
      ],
      paginatedUsers: [
        {
          id: 1,
          name: "John Doe",
          username: "john",
          email: "john@mail.com",
          website: "example.com",
        },
      ],
    });

    render(<UserListPage />);
    expect(screen.getAllByText("John Doe")[0]).toBeInTheDocument();
    expect(screen.getAllByText("@john")[0]).toBeInTheDocument();
  });

  it("should call search handler", () => {
    const handleSearchChange = jest.fn();

    (useUserListPage as jest.Mock).mockReturnValue({
      ...mockHook,
      handleSearchChange,
    });

    render(<UserListPage />);

    const header = screen.getByPlaceholderText(/search by name or email/i);

    fireEvent.change(header, { target: { value: "john" } });

    expect(handleSearchChange).toHaveBeenCalled();
  });
});
