import { db } from "@/lib/db";

export async function GET(req, { params }) {
  const { id } = params;

  const [rows] = await db.query("SELECT * FROM devices WHERE id=?", [id]);
  return Response.json(rows[0]);
}

export async function PUT(req, { params }) {
  const { id } = params;
  const body = await req.json();

  const { name, model, department_id, install_date, status_id, note } = body;

  await db.query(
    `UPDATE devices 
     SET name=?, model=?, department_id=?, install_date=?, status_id=?, note=? 
     WHERE id=?`,
    [name, model, department_id, install_date, status_id, note, id]
  );

  return Response.json({ message: "Updated" });
}

export async function DELETE(req, { params }) {
  const { id } = params;

  await db.query("DELETE FROM devices WHERE id=?", [id]);

  return Response.json({ message: "Deleted" });
}
