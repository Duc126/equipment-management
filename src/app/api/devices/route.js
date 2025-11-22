import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query(`
      SELECT 
        d.id,
        d.name,
        d.model,
        d.install_date,
        d.note,
        s.name AS status_name,
        dept.name AS department_name
      FROM devices d
      LEFT JOIN status s ON d.status_id = s.id
      LEFT JOIN departments dept ON d.department_id = dept.id
      ORDER BY d.id DESC
    `);

    return Response.json({ data: rows });
  } catch (error) {
    console.error("DB ERROR:", error);
    return Response.json({ error: "Database error" }, { status: 500 });
  }
}
