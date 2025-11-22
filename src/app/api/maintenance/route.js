// import { db } from "@/lib/db";

// export async function GET() {
//   const [rows] = await db.query(`
//     SELECT m.*, d.name AS deviceName 
//     FROM maintenance m
//     LEFT JOIN devices d ON d.id = m.device_id
//   `);

//   return Response.json(rows);
// }

// export async function POST(req) {
//   const body = await req.json();
//   const { device_id, date, description, technician } = body;

//   await db.query(
//     `INSERT INTO maintenance (device_id, date, description, technician) 
//      VALUES (?, ?, ?, ?)`,
//     [device_id, date, description, technician]
//   );

//   return Response.json({ message: "Created" });
// }
