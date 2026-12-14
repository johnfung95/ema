"use client";
import { IoMdSend } from "react-icons/io";
import { useState } from "react";
import { Comment } from "@/interface/CommentsDataModel";

const MAX_COMMENT_LENGTH = 500;

interface CommentFieldProps {
  id: string;
  onCommentCreated: (comment: Comment) => void;
}

const CommentField: React.FC<CommentFieldProps> = ({
  id,
  onCommentCreated,
}) => {
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleCommentSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = comment.trim();

    if (!content || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/create-comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, content }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send comment.");
      }

      onCommentCreated(data.comment);
      setComment("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to send comment. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleCommentSubmit}>
      <div className="flex justify-center items-center gap-2">
        <label htmlFor={`comment-${id}`} className="sr-only">
          Add a comment
        </label>
        <textarea
          id={`comment-${id}`}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Your comment ..."
          rows={3}
          maxLength={MAX_COMMENT_LENGTH}
          disabled={isSubmitting}
          className="p-2 bg-white w-full rounded text-black resize-none border-2 border-black disabled:opacity-60"
        />
        <button
          type="submit"
          aria-label="Submit comment"
          disabled={!comment.trim() || isSubmitting}
          className="hover:cursor-pointer hover:text-white hover:bg-blue-300 text-4xl bg-blue-400 p-2 rounded-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          <IoMdSend aria-hidden="true" />
        </button>
      </div>
      <div className="flex justify-between gap-4 text-sm">
        <p role="alert" className="text-red-700">
          {error}
        </p>
        <p className="ml-auto text-gray-600">
          {comment.length}/{MAX_COMMENT_LENGTH}
        </p>
      </div>
    </form>
  );
};

export default CommentField;
