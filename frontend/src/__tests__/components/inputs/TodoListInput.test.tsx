import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoListInput from "@/components/inputs/TodoListInput";

describe("TodoListInput", () => {
  it("renders existing checklist items", () => {
    render(<TodoListInput todoChecklist={["Item 1", "Item 2"]} setTodoChecklist={vi.fn()} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("adds a trimmed item and clears the input", async () => {
    const user = userEvent.setup();
    const setTodoChecklist = vi.fn();
    render(<TodoListInput todoChecklist={[]} setTodoChecklist={setTodoChecklist} />);

    const input = screen.getByPlaceholderText("Enter a Task");
    await user.type(input, "New task");
    await user.click(screen.getByText("Add"));

    expect(setTodoChecklist).toHaveBeenCalledWith(["New task"]);
    expect(input).toHaveValue("");
  });

  it("does not add a blank or whitespace-only item", async () => {
    const user = userEvent.setup();
    const setTodoChecklist = vi.fn();
    render(<TodoListInput todoChecklist={[]} setTodoChecklist={setTodoChecklist} />);

    await user.type(screen.getByPlaceholderText("Enter a Task"), "   ");
    await user.click(screen.getByText("Add"));

    expect(setTodoChecklist).not.toHaveBeenCalled();
  });

  it("removes an item by index", async () => {
    const user = userEvent.setup();
    const setTodoChecklist = vi.fn();
    render(
      <TodoListInput
        todoChecklist={["Item 1", "Item 2"]}
        setTodoChecklist={setTodoChecklist}
      />
    );

    const [removeFirst] = screen.getAllByRole("button", { name: "" });
    await user.click(removeFirst);

    expect(setTodoChecklist).toHaveBeenCalledWith(["Item 2"]);
  });

  it("pads single-digit indices and doesn't pad double-digit ones", () => {
    const items = Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`);
    render(<TodoListInput todoChecklist={items} setTodoChecklist={vi.fn()} />);

    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("09")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });
});
