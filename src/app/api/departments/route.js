import { db } from "@/lib/db";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM departments");
  return Response.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  const { name, note } = body;

  await db.query(
    "INSERT INTO departments (name, note) VALUES (?, ?)",
    [name, note]
  );

  return Response.json({ message: "Created" });
}
