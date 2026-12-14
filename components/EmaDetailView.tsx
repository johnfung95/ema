"use client";
import { useState } from "react";
import Ema from "@/components/Ema";
import CommentSection from "@/components/CommentSection";
import CommentField from "@/components/CommentField";
import ContentPageNumBar from "@/components/UI/ContentPageNumBar";
import moment from "moment";
import { useEma } from "@/contexts/EmaContext";
import { Comment } from "@/interface/CommentsDataModel";

interface EmaDetail {
  id: string;
  ema: {
    content: string;
    author: string;
    createdAt: string | Date;
    likes: number;
  };
  comments: Comment[];
}

const EmaDetailView: React.FC<EmaDetail> = ({
  id,
  ema,
  comments: initialComments,
}) => {
  const emaContext = useEma();
  const [comments, setComments] = useState(initialComments);
  const [pageNum, setPageNum] = useState(1);
  const perPage = 5;
  const totalPages = Math.ceil(comments.length / perPage);
  const prevPage = Math.max(pageNum - 1, 1);
  const nextPage = Math.min(pageNum + 1, totalPages);
  const start = (pageNum - 1) * perPage;
  const pageComments = comments.slice(start, start + perPage);

  const pages: number[] = [];
  const offsetNumbers = 3;

  for (let i = pageNum - offsetNumbers; i <= pageNum + offsetNumbers; i++) {
    if (i >= 1 && i <= totalPages) {
      pages.push(i);
    }
  }

  const pageChangeHandler = (newPageNum: number) => {
    setPageNum(newPageNum);
  };

  const commentCreatedHandler = (comment: Comment) => {
    setComments((currentComments) => [comment, ...currentComments]);
    setPageNum(1);
  };

  return (
    <div>
      <Ema
        id={id}
        content={ema.content}
        imgStyle={"w-96 h-96 min-w-80 min-h-80"}
        bottomBarStyle={"w-96"}
        author={ema.author}
        createdAt={moment(ema.createdAt).format("YYYY-MM-DD")}
        likes={ema.likes}
      />
      {emaContext.isCommentClicked && (
        <div className="mt-8">
          <CommentField id={id} onCommentCreated={commentCreatedHandler} />
        </div>
      )}
      <section className="mt-8" aria-label="Comments">
        <h2 className="text-center text-xl font-bold">
          Comments ({comments.length})
        </h2>
        {comments.length === 0 ? (
          <p className="mt-4 text-center">No comments yet.</p>
        ) : (
          <div className="mt-4">
            <div className="m-4">
              <CommentSection comments={pageComments} />
            </div>
            <ContentPageNumBar
              pageNum={pageNum}
              prevPage={prevPage}
              pages={pages}
              totalPages={totalPages}
              nextPage={nextPage}
              pageChangeHandler={pageChangeHandler}
            />
          </div>
        )}
      </section>
    </div>
  );
};

export default EmaDetailView;
