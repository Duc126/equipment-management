import { db } from "@/lib/db";

export async function PUT(req, { params }) {
  const { id } = params;
  const body = await req.json();
  const { name } = body;

  await db.query("UPDATE status SET name=? WHERE id=?", [name, id]);

  return Response.json({ message: "Updated" });
}

export async function DELETE(req, { params }) {
  const { id } = params;

  await db.query("DELETE FROM status WHERE id=?", [id]);

  return Response.json({ message: "Deleted" });
}
