export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
// 1. เปลี่ยนการ import จาก mysqlPool เป็น getDb
import { getDb } from "@/utils/db";

export async function GET() {
  try {
    // 2. เรียกใช้งานผ่าน getDb()
    // (ถ้าใน utils/db.js คุณใช้ mysql2/promise แล้ว ไม่ต้องมี .promise() อีก)
    const db = getDb();

    const [rows] = await db.query(`
      SELECT
        campus_name_thai,
        department_name_thai
      FROM departments
    `);

    const grouped = {};

    rows.forEach(({ campus_name_thai, department_name_thai }) => {
      const campus = campus_name_thai?.trim();
      const department = department_name_thai?.trim();

      if (!campus || !department) return;

      if (!grouped[campus]) {
        grouped[campus] = {
          name: campus,
          children: [],
        };
      }

      grouped[campus].children.push({
        name: department,
      });
    });

    const treemapData = Object.values(grouped).map((campus) => {
      campus.children.sort((a, b) => a.name.localeCompare(b.name));
      return campus;
    });

    return NextResponse.json(treemapData);
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Database query failed" },
      { status: 500 },
    );
  }
}
