import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");

    return new Response(
      JSON.stringify({ message: "Connected!", result: rows[0].result }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ message: "Failed to connect", error: err.message }),
      { status: 500 }
    );
  }
}
