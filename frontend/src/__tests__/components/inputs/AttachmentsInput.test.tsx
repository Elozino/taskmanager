import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AttachmentsInput from "@/components/inputs/AttachmentsInput";

describe("AttachmentsInput", () => {
  it("renders existing attachments", () => {
    render(<AttachmentsInput attachments={["file1.pdf", "file2.pdf"]} setAttachments={vi.fn()} />);
    expect(screen.getByText("file1.pdf")).toBeInTheDocument();
    expect(screen.getByText("file2.pdf")).toBeInTheDocument();
  });

  it("adds a trimmed attachment and clears the input", async () => {
    const user = userEvent.setup();
    const setAttachments = vi.fn();
    render(<AttachmentsInput attachments={[]} setAttachments={setAttachments} />);

    const input = screen.getByPlaceholderText("Add File Link...");
    await user.type(input, "https://example.com/file.pdf");
    await user.click(screen.getByText("Add"));

    expect(setAttachments).toHaveBeenCalledWith(["https://example.com/file.pdf"]);
    expect(input).toHaveValue("");
  });

  it("does not add a blank attachment", async () => {
    const user = userEvent.setup();
    const setAttachments = vi.fn();
    render(<AttachmentsInput attachments={[]} setAttachments={setAttachments} />);

    await user.click(screen.getByText("Add"));

    expect(setAttachments).not.toHaveBeenCalled();
  });

  it("removes an attachment by index", async () => {
    const user = userEvent.setup();
    const setAttachments = vi.fn();
    render(
      <AttachmentsInput
        attachments={["file1.pdf", "file2.pdf"]}
        setAttachments={setAttachments}
      />
    );

    const [removeFirst] = screen.getAllByRole("button");
    await user.click(removeFirst);

    expect(setAttachments).toHaveBeenCalledWith(["file2.pdf"]);
  });
});
