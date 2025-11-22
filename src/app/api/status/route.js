import { db } from "@/lib/db";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM status");
  return Response.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  const { name } = body;

  await db.query("INSERT INTO status (name) VALUES (?)", [name]);

  return Response.json({ message: "Created" });
}
