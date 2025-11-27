import { db, schemaName } from "@/libs/database";

export async function GET() {
  try {
    const posts = await db
      .withSchema(schemaName)
      .selectFrom("posts")
      .innerJoin("authors", "authors.id", "posts.author_id")
      .select([
        "posts.id",
        "posts.title",
        "posts.slug",
        "posts.excerpt",
        "posts.published",
        "posts.author_id",
        "authors.name as author_name",
      ])
      .orderBy("posts.published", "desc")
      .execute();

    return Response.json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return Response.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}
