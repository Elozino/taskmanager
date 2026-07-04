import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SelectUsers from "@/components/inputs/SelectUsers";

const mockUseGetAllUsers = vi.fn();
vi.mock("@/service/hooks/user.service", () => ({
  useGetAllUsers: () => mockUseGetAllUsers(),
}));

const users = [
  { _id: "u1", name: "Ada Lovelace", email: "ada@example.com", profileImageUrl: "ada.png" },
  { _id: "u2", name: "Alan Turing", email: "alan@example.com", profileImageUrl: null },
];

describe("SelectUsers", () => {
  beforeEach(() => {
    mockUseGetAllUsers.mockReturnValue({ data: users });
  });

  it("shows an 'Add Members' button when no one is selected", () => {
    render(<SelectUsers selectedUsers={[]} setSelectedUsers={vi.fn()} />);
    expect(screen.getByText("Add Members")).toBeInTheDocument();
  });

  it("opens the modal listing all users when clicked", async () => {
    const user = userEvent.setup();
    render(<SelectUsers selectedUsers={[]} setSelectedUsers={vi.fn()} />);

    await user.click(screen.getByText("Add Members"));

    expect(screen.getByText("Select Users")).toBeInTheDocument();
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("Alan Turing")).toBeInTheDocument();
  });

  it("discards temp selection when Cancel is clicked", async () => {
    const user = userEvent.setup();
    const setSelectedUsers = vi.fn();
    render(<SelectUsers selectedUsers={[]} setSelectedUsers={setSelectedUsers} />);

    await user.click(screen.getByText("Add Members"));
    await user.click(screen.getAllByRole("checkbox")[0]);
    await user.click(screen.getByText("CANCEL"));

    expect(setSelectedUsers).not.toHaveBeenCalled();
    expect(screen.queryByText("Select Users")).not.toBeInTheDocument();
  });

  it("calls setSelectedUsers with checked users when Done is clicked", async () => {
    const user = userEvent.setup();
    const setSelectedUsers = vi.fn();
    render(<SelectUsers selectedUsers={[]} setSelectedUsers={setSelectedUsers} />);

    await user.click(screen.getByText("Add Members"));
    await user.click(screen.getAllByRole("checkbox")[0]);
    await user.click(screen.getByText("DONE"));

    expect(setSelectedUsers).toHaveBeenCalledWith(["u1"]);
  });

  it("shows an avatar group instead of the button when users are selected", () => {
    render(<SelectUsers selectedUsers={["u1"]} setSelectedUsers={vi.fn()} />);

    expect(screen.queryByText("Add Members")).not.toBeInTheDocument();
    expect(screen.getByAltText("avatar-0")).toBeInTheDocument();
  });
});
