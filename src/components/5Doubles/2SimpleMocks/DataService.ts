import type { Comment } from "./Model";

const getCommentForPost = async (id: string): Promise<Comment[]> => {
  console.log(`getting comments for post ${id}`);
  const comments: Comment[] = [];
  comments.push({
    content: "This is awesome!",
  });
  comments.push({
    content: "Nice car!",
  });
  return comments;
};

export default getCommentForPost;
