import { db, schemaName } from "@/libs/database";

export async function GET() {
  try {
    const authors = await db
      .withSchema(schemaName)
      .selectFrom("authors")
      .selectAll()
      .orderBy("created", "desc")
      .execute();

    return Response.json(authors);
  } catch (error) {
    console.error("Error fetching authors:", error);
    return Response.json(
      { error: "Failed to fetch authors" },
      { status: 500 }
    );
  }
}
