import Post from "./Post";
import { render, screen, within, act } from "@testing-library/react";
import * as DataService from "./DataService";

describe("Post tests with mocks", () => {
  it("should load initial comments", async () => {
    const getCommentsForPostSpy = vi.spyOn(DataService, "getCommentsForPost");
    getCommentsForPostSpy.mockResolvedValueOnce([
      {
        content: "Cool1",
      },
      {
        content: "Cool2",
      },
      {
        content: "Cool2",
      }
    ]);

    await act(async () => {
      render(<Post content="Hello" id="123" user="Alex" />);
    });

    const commentsContainer = screen.getByTestId("post-comment-container");
    const comments = within(commentsContainer).getAllByRole("paragraph");

    const userContainer = screen.getByTestId("post-container");

    expect(comments.length).toBe(3);
    expect(comments[0]).toHaveTextContent("Cool1");
    expect(comments[1]).toHaveTextContent("Cool2");

    expect(getCommentsForPostSpy).toHaveBeenCalledTimes(1);
    expect(getCommentsForPostSpy).toHaveBeenCalledWith("123");
    
    expect(userContainer).toHaveTextContent("Alex");
    expect(userContainer).toHaveTextContent("Hello");
  });
});
