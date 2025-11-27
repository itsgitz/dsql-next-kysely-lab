import { db, schemaName } from "@/libs/database";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, content, excerpt, author_id } = body;

    if (!title || !slug || !content) {
      return Response.json(
        { error: "Missing required fields: title, slug, content" },
        { status: 400 },
      );
    }

    const post = await db
      .withSchema(schemaName)
      .insertInto("posts")
      .values({
        title,
        slug,
        content,
        excerpt: excerpt || null,
        author_id: author_id || null,
      })
      .returningAll()
      .executeTakeFirst();

    return Response.json(post, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    return Response.json({ error: "Failed to create post" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, title, slug, content, excerpt, author_id } = body;

    if (!id) {
      return Response.json(
        { error: "Missing required field: id" },
        { status: 400 },
      );
    }

    const updateData: Record<string, any> = {};
    if (title !== undefined) updateData.title = title;
    if (slug !== undefined) updateData.slug = slug;
    if (content !== undefined) updateData.content = content;
    if (excerpt !== undefined) updateData.excerpt = excerpt;
    if (author_id !== undefined) updateData.author_id = author_id;
    updateData.updated = new Date().toISOString();

    const post = await db
      .withSchema(schemaName)
      .updateTable("posts")
      .set(updateData)
      .where("id", "=", id)
      .returningAll()
      .executeTakeFirst();

    if (!post) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    return Response.json(post);
  } catch (error) {
    console.error("Error updating post:", error);
    return Response.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return Response.json(
        { error: "Missing required field: id" },
        { status: 400 },
      );
    }

    const post = await db
      .withSchema(schemaName)
      .deleteFrom("posts")
      .where("id", "=", id)
      .returningAll()
      .executeTakeFirst();

    if (!post) {
      return Response.json({ error: "Post not found" }, { status: 404 });
    }

    return Response.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    return Response.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
