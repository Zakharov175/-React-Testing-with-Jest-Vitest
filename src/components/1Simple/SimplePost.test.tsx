import { render, screen, within } from "@testing-library/react";
import { SimplePost } from "./SimplePost";

describe("SimplePost test suite", () => {
  it("should be rendered in the document - no likes", () => {
    const someUserName = "Alex";
    const someContent = "Some content";
    render(<SimplePost user={someUserName} content={someContent} />);
    screen.logTestingPlaygroundURL();
    screen.debug();
    expect(screen.getByText(`${someUserName}:`)).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.includes(someUserName))
    ).toBeInTheDocument();
    expect(
      screen.getByText((content) => content.startsWith(someUserName))
    ).toBeInTheDocument();
    expect(screen.getByText(someContent)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(someUserName))).toBeInTheDocument();
    const postContainer = screen.getByTestId("post-container");
    const user = screen.getByRole("heading");
    const postContent = screen.getByRole("paragraph");
    const likesList = screen.queryByRole("list");

    expect(postContainer).toBeInTheDocument();
    expect(user).toHaveTextContent(someUserName);
    expect(postContent).toHaveTextContent(someContent);
    expect(likesList).not.toBeInTheDocument();
  });
  it("should be rendered int the document - with likes", () => {
    const someLikes = ["John", "Mary"];
    render(
      <SimplePost user="Alex" content="Some content" likesBy={someLikes} />
    );
    const likesContainer = screen.getByTestId("likes-container");
    const likes = within(likesContainer).getAllByRole("listitem");
    expect(likes).toHaveLength(2);
    expect(likes[0]).toHaveTextContent("John");
    expect(likes[1]).toHaveTextContent("Mary");
  });
});
