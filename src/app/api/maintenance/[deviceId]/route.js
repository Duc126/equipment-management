import { db } from "@/lib/db";

export async function GET(req, { params }) {
  const { deviceId } = params;

  const [rows] = await db.query(
    `SELECT * FROM maintenance WHERE device_id=?`,
    [deviceId]
  );

  return Response.json(rows);
}
