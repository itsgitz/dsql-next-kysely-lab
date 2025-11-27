import { db, schemaName } from "@/libs/database";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const post = await db
      .withSchema(schemaName)
      .selectFrom("posts")
      .innerJoin("authors", "authors.id", "posts.author_id")
      .select([
        "posts.id",
        "posts.title",
        "posts.slug",
        "posts.content",
        "posts.excerpt",
        "posts.published",
        "posts.updated",
        "posts.author_id",
        "authors.name as author_name",
      ])
      .where("posts.slug", "=", slug)
      .limit(1)
      .executeTakeFirst();

    if (!post) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    return Response.json(post);
  } catch (error) {
    console.error("Error fetching post:", error);
    return Response.json({ error: "Failed to fetch post" }, { status: 500 });
  }
}
