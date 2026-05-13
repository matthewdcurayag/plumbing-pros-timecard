import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { employeeRates } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req: Request) => {
  if (req.method === "GET") {
    const rows = await db.select().from(employeeRates);
    const ratesMap: Record<string, number> = {};
    for (const row of rows) {
      ratesMap[row.employee] = row.rate;
    }
    return Response.json(ratesMap);
  }

  if (req.method === "POST") {
    const { employee, rate } = await req.json();

    if (!employee) {
      return Response.json({ error: "Missing employee" }, { status: 400 });
    }

    const existing = await db
      .select()
      .from(employeeRates)
      .where(eq(employeeRates.employee, employee));

    if (existing.length > 0) {
      const [updated] = await db
        .update(employeeRates)
        .set({ rate: rate || 0 })
        .where(eq(employeeRates.id, existing[0].id))
        .returning();
      return Response.json(updated);
    }

    const [inserted] = await db
      .insert(employeeRates)
      .values({ employee, rate: rate || 0 })
      .returning();
    return Response.json(inserted, { status: 201 });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/rates",
};
