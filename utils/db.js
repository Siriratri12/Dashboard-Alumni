import { getDb } from "@/utils/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb(); // เรียกใช้ผ่านฟังก์ชัน getDb() แทน
    const [rows] = await db.query("SELECT ... ");
    return Response.json(rows);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
