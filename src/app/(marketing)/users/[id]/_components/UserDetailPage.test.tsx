import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import UserDetailPage from "./UserDetailPage";
import { useDetailUser } from "@/api/user/get";
import { usePosts } from "@/api/post/get";
import { useTodos } from "@/api/todo/get";

jest.mock("next/link", () => {
  const MockLink = ({
    children,
    href,
  }: {
    children: ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>;

  MockLink.displayName = "MockLink";

  return MockLink;
});

jest.mock("@/api/user/get", () => ({
  useDetailUser: jest.fn(),
}));

jest.mock("@/api/post/get", () => ({
  usePosts: jest.fn(),
}));

jest.mock("@/api/todo/get", () => ({
  useTodos: jest.fn(),
}));

const mockUseDetailUser = useDetailUser as jest.Mock;
const mockUsePosts = usePosts as jest.Mock;
const mockUseTodos = useTodos as jest.Mock;

describe("UserDetailPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render loading state", () => {
    mockUseDetailUser.mockReturnValue({
      data: null,
      isLoading: true,
      isError: false,
    });

    mockUsePosts.mockReturnValue({
      data: [],
      isLoading: false,
    });

    mockUseTodos.mockReturnValue({
      data: [],
      isLoading: false,
    });

    const { container } = render(<UserDetailPage identifier={1} />);

    expect(container).toBeInTheDocument();
  });

  it("should render error state", () => {
    mockUseDetailUser.mockReturnValue({
      data: null,
      isLoading: false,
      isError: true,
    });

    mockUsePosts.mockReturnValue({
      data: [],
      isLoading: false,
    });

    mockUseTodos.mockReturnValue({
      data: [],
      isLoading: false,
    });

    render(<UserDetailPage identifier={1} />);

    expect(screen.getByText("User not found")).toBeInTheDocument();
  });

  it("should render user detail page", () => {
    mockUseDetailUser.mockReturnValue({
      data: {
        id: 1,
        name: "John Doe",
        username: "john",
        email: "john@example.com",
        website: "john.dev",
        company: {
          name: "Acme Inc",
        },
        address: {
          city: "Jakarta",
        },
      },
      isLoading: false,
      isError: false,
    });

    mockUsePosts.mockReturnValue({
      data: [
        {
          id: 1,
          title: "Post title",
          body: "Post body",
        },
      ],
      isLoading: false,
    });

    mockUseTodos.mockReturnValue({
      data: [
        {
          id: 1,
          title: "Todo title",
          completed: true,
        },
      ],
      isLoading: false,
    });

    render(<UserDetailPage identifier={1} />);
    expect(screen.getAllByText("John Doe")[0]).toBeInTheDocument();
    expect(screen.getByText("Posts (1)")).toBeInTheDocument();
    expect(screen.getByText("Todos (1)")).toBeInTheDocument();
  });

  it("should match snapshot", () => {
    mockUseDetailUser.mockReturnValue({
      data: {
        id: 1,
        name: "John Doe",
        username: "john",
        email: "john@example.com",
        website: "john.dev",
        company: {
          name: "Acme Inc",
        },
        address: {
          city: "Jakarta",
        },
      },
      isLoading: false,
      isError: false,
    });

    mockUsePosts.mockReturnValue({
      data: [],
      isLoading: false,
    });

    mockUseTodos.mockReturnValue({
      data: [],
      isLoading: false,
    });

    const { container } = render(<UserDetailPage identifier={1} />);

    expect(container).toMatchSnapshot();
  });
});
