import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SelectDropDown from "@/components/ui/SelectDropDown";

const options = [
  { label: "Low", value: "Low" },
  { label: "Medium", value: "Medium" },
];

describe("SelectDropDown", () => {
  it("shows the placeholder when no value is selected", () => {
    render(
      <SelectDropDown options={options} name="priority" placeholder="Select priority" onChange={vi.fn()} />
    );
    expect(screen.getByText("Select priority")).toBeInTheDocument();
  });

  it("shows the label matching the current value", () => {
    render(
      <SelectDropDown options={options} name="priority" value="Medium" onChange={vi.fn()} />
    );
    expect(screen.getByText("Medium")).toBeInTheDocument();
  });

  it("reveals options when opened", async () => {
    const user = userEvent.setup();
    render(
      <SelectDropDown options={options} name="priority" placeholder="Select priority" onChange={vi.fn()} />
    );

    expect(screen.queryByText("Low")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button"));
    expect(screen.getByText("Low")).toBeInTheDocument();
  });

  it("calls onChange with the selected option and closes the list", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SelectDropDown options={options} name="priority" placeholder="Select priority" onChange={onChange} />
    );

    await user.click(screen.getByRole("button"));
    await user.click(screen.getByText("Low"));

    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: { name: "priority", value: "Low" } })
    );
    expect(screen.queryByText("Medium")).not.toBeInTheDocument();
  });
});
