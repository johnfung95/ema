import { getSingleEma, getSingleComments } from "@/utils/database";
import EmaDetailView from "@/components/EmaDetailView";
import { Comment } from "@/interface/CommentsDataModel";
import { notFound } from "next/navigation";

export default async function EmaContentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const singleEma = await getSingleEma(id);

  if (!singleEma) {
    notFound();
  }

  const commentsObj = singleEma.commentId
    ? await getSingleComments(singleEma.commentId)
    : null;

  const sortedComments: Comment[] = [...(commentsObj?.comments ?? [])].sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return <EmaDetailView id={id} ema={singleEma} comments={sortedComments} />;
}
