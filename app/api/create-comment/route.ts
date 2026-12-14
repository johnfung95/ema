import { sendComment } from "@/utils/database";
import { ObjectId } from "mongodb";

const MAX_COMMENT_LENGTH = 500;

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const id = body?.id;
    const content = typeof body?.content === "string" ? body.content.trim() : "";

    if (typeof id !== "string" || !ObjectId.isValid(id)) {
      return Response.json({ error: "A valid ema ID is required." }, { status: 400 });
    }

    if (!content) {
      return Response.json({ error: "Comment content is required." }, { status: 400 });
    }

    if (content.length > MAX_COMMENT_LENGTH) {
      return Response.json(
        { error: `Comments must be ${MAX_COMMENT_LENGTH} characters or fewer.` },
        { status: 400 }
      );
    }

    const comment = await sendComment(id, content);

    if (!comment) {
      return Response.json({ error: "Ema not found." }, { status: 404 });
    }

    return Response.json(
      { message: "Comment added successfully.", comment },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create comment:", error);
    return Response.json(
      { error: "Failed to send comment. Please try again later." },
      { status: 500 }
    );
  }
};
