import { useState, useEffect } from "react";
import type { Comment } from "./Model";
import getCommentForPost from "./DataService";

let nextId = 0;

const Post = (props: { content: string; user: string; id: string }) => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [errorState, setErrorState] = useState("");

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const comments = await getCommentForPost(props.id);
        setComments(comments);
      } catch (e) {
        setErrorState("Error fetching comments!");
        console.error(e);
      }
    };
    fetchComments();
  }, []);

  if (errorState) {
    return <p>Error fetching comments!</p>;
  }

  return (
    <div>
      <div data-testid="post-container">
        <h2>{props.user}</h2>
        <p>{props.content}</p>
      </div>
      <div data-testid="comment-container">
        <input
          data-testid="comment-input"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button
          onClick={() => {
            // comments.push({
            //   content: comment,
            // });
            setComments([...comments, { content: comment }]);
            setComment("");
          }}
        >
          Comment
        </button>
        <div data-testid="post-comment-container">
          {comments?.map((comment) => {
            return <p key={nextId++}>{comment.content}</p>;
          })}
        </div>
      </div>
    </div>
  );
};

export default Post;
