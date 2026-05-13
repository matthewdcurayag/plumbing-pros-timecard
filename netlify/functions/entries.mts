import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { timecardEntries } from "../../db/schema.js";
import { eq, and } from "drizzle-orm";

export default async (req: Request) => {
  if (req.method === "GET") {
    const url = new URL(req.url);
    const employee = url.searchParams.get("employee");
    const weekKey = url.searchParams.get("weekKey");

    let query = db.select().from(timecardEntries);

    if (employee && weekKey) {
      const rows = await db
        .select()
        .from(timecardEntries)
        .where(
          and(
            eq(timecardEntries.employee, employee),
            eq(timecardEntries.weekKey, weekKey)
          )
        );
      return Response.json(rows);
    }

    if (employee) {
      const rows = await db
        .select()
        .from(timecardEntries)
        .where(eq(timecardEntries.employee, employee));
      return Response.json(rows);
    }

    const rows = await db.select().from(timecardEntries);
    return Response.json(rows);
  }

  if (req.method === "POST") {
    const { employee, weekKey, dayName, hours, jobType, customerAddress, description } =
      await req.json();

    if (!employee || !weekKey || !dayName) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existing = await db
      .select()
      .from(timecardEntries)
      .where(
        and(
          eq(timecardEntries.employee, employee),
          eq(timecardEntries.weekKey, weekKey),
          eq(timecardEntries.dayName, dayName)
        )
      );

    if (existing.length > 0) {
      const [updated] = await db
        .update(timecardEntries)
        .set({
          hours: hours || 0,
          jobType: jobType || null,
          customerAddress: customerAddress || null,
          description: description || null,
          updatedAt: new Date(),
        })
        .where(eq(timecardEntries.id, existing[0].id))
        .returning();
      return Response.json(updated);
    }

    const [inserted] = await db
      .insert(timecardEntries)
      .values({
        employee,
        weekKey,
        dayName,
        hours: hours || 0,
        jobType: jobType || null,
        customerAddress: customerAddress || null,
        description: description || null,
      })
      .returning();
    return Response.json(inserted, { status: 201 });
  }

  if (req.method === "DELETE") {
    await db.delete(timecardEntries);
    return Response.json({ success: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/entries",
};
