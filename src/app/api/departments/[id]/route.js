import { db } from "@/lib/db";

export async function PUT(req, { params }) {
  const { id } = params;
  const body = await req.json();
  const { name, note } = body;

  await db.query(
    "UPDATE departments SET name=?, note=? WHERE id=?",
    [name, note, id]
  );

  return Response.json({ message: "Updated" });
}

export async function DELETE(req, { params }) {
  const { id } = params;

  await db.query("DELETE FROM departments WHERE id=?", [id]);

  return Response.json({ message: "Deleted" });
}
