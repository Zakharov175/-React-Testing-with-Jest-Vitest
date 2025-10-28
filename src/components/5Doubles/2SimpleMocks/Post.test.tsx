import Post from "./Post";
import { render, screen, within, act } from "@testing-library/react";
import { vi } from "vitest";
import getCommentForPost from "./DataService";
import { getCommentsForPost } from "../3MockSpies/DataService";
import userEvent from "@testing-library/user-event";

// vi.mock("./DataService", () => ({
//   default: vi.fn(() => [{ content: "Cool1" }, { content: "Cool2" }]),
//   getCommentForPost: vi.fn(() => [{ content: "Cool1" }, { content: "Cool2" }]),
// }));

vi.mock("./DataService", () => ({
  default: vi.fn(),
  getCommentForPost: vi.fn(),
}));

describe("Post tests with mocks", () => {
  it("Should load initial comments", async () => {
    (getCommentForPost as any).mockResolvedValueOnce([
      { content: "Cool1" },
      { content: "Cool2" },
      { content: "Cool3" },
    ]);
    await act(async () => {
      render(<Post id="123" content="Hello" user="Alex" />);
    });
    const commentsContainer = screen.getByTestId("post-comment-container");
    const comments = within(commentsContainer).getAllByRole("paragraph");
    expect(comments.length).toBe(3);
    expect(comments[0]).toHaveTextContent("Cool1");
    expect(comments[1]).toHaveTextContent("Cool2");
    expect(comments[2]).toHaveTextContent("Cool3");
  });
  it("Should an error message when fetch fails", async () => {
    (getCommentForPost as any).mockRejectedValueOnce(
      new Error("Network error")
    );
    await act(async () => {
      render(<Post id="999" content="Test Content" user="Alex" />);
    });
    expect(screen.getByText("Error fetching comments!")).toBeInTheDocument();
  });

  it("Should allow  adding  a new  comment", async () => {
    (getCommentForPost as any).mockResolvedValueOnce([
      { content: "Cool1" },
      { content: "Cool2" },
    ]);
    await act(async () => {
      render(<Post id="123" content="Hi" user="Alice" />);
    });

    const initialComments = await screen.findAllByText(/Cool/i);
    expect(initialComments.length).toBe(2);

    const input = screen.getByTestId("comment-input");
    const button = screen.getByText("Comment");

    await act(async () => {
      await userEvent.type(input, "Nice post!");
      await userEvent.click(button);
    });
    const updatedComments = await screen.findAllByText(/Cool|Nice post!/i);
    expect(updatedComments.length).toBe(3);
    expect(screen.getByText("Nice post!")).toBeInTheDocument();
  });
});
