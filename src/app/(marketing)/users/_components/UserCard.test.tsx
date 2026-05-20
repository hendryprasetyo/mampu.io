/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, fireEvent } from "@testing-library/react";
import { UserCard } from "./UserCard";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

const pushMock = jest.fn();

const mockUser = {
  id: 1,
  name: "John Doe",
  username: "johndoe",
  email: "john@example.com",
  website: "example.com",
};

describe("UserCard", () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: pushMock,
    });

    pushMock.mockClear();
  });

  it("should render correctly (snapshot)", () => {
    const { container } = render(<UserCard user={mockUser as any} />);
    expect(container).toMatchSnapshot();
  });

  it("should navigate when card is clicked", () => {
    render(<UserCard user={mockUser as any} />);

    fireEvent.click(screen.getByRole("button"));

    expect(pushMock).toHaveBeenCalledWith("/users/1");
  });

  it("should navigate when pressing Enter", () => {
    render(<UserCard user={mockUser as any} />);

    fireEvent.keyDown(screen.getByRole("button"), {
      key: "Enter",
    });

    expect(pushMock).toHaveBeenCalledWith("/users/1");
  });

  it("should navigate when pressing Space", () => {
    render(<UserCard user={mockUser as any} />);

    fireEvent.keyDown(screen.getByRole("button"), {
      key: " ",
    });

    expect(pushMock).toHaveBeenCalledWith("/users/1");
  });

  it("should not navigate when clicking website link", () => {
    render(<UserCard user={mockUser as any} />);

    fireEvent.click(screen.getByText("example.com"));

    expect(pushMock).not.toHaveBeenCalled();
  });
});
