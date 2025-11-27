import { db, schemaName } from "@/libs/database";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name } = body;

    if (!name) {
      return Response.json(
        { error: "Missing required field: name" },
        { status: 400 }
      );
    }

    const author = await db
      .withSchema(schemaName)
      .insertInto("authors")
      .values({ name })
      .returningAll()
      .executeTakeFirst();

    return Response.json(author, { status: 201 });
  } catch (error) {
    console.error("Error creating author:", error);
    return Response.json(
      { error: "Failed to create author" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name } = body;

    if (!id || !name) {
      return Response.json(
        { error: "Missing required fields: id, name" },
        { status: 400 }
      );
    }

    const author = await db
      .withSchema(schemaName)
      .updateTable("authors")
      .set({
        name,
        updated: new Date().toISOString(),
      })
      .where("id", "=", id)
      .returningAll()
      .executeTakeFirst();

    if (!author) {
      return Response.json({ error: "Author not found" }, { status: 404 });
    }

    return Response.json(author);
  } catch (error) {
    console.error("Error updating author:", error);
    return Response.json(
      { error: "Failed to update author" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return Response.json(
        { error: "Missing required field: id" },
        { status: 400 }
      );
    }

    const author = await db
      .withSchema(schemaName)
      .deleteFrom("authors")
      .where("id", "=", id)
      .returningAll()
      .executeTakeFirst();

    if (!author) {
      return Response.json({ error: "Author not found" }, { status: 404 });
    }

    return Response.json({ message: "Author deleted successfully" });
  } catch (error) {
    console.error("Error deleting author:", error);
    return Response.json(
      { error: "Failed to delete author" },
      { status: 500 }
    );
  }
}
