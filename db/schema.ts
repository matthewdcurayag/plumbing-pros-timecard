import { pgTable, serial, text, real, timestamp, unique } from "drizzle-orm/pg-core";

export const timecardEntries = pgTable(
  "timecard_entries",
  {
    id: serial().primaryKey(),
    employee: text().notNull(),
    weekKey: text("week_key").notNull(),
    dayName: text("day_name").notNull(),
    hours: real().notNull().default(0),
    jobType: text("job_type"),
    customerAddress: text("customer_address"),
    description: text(),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => [unique().on(table.employee, table.weekKey, table.dayName)]
);

export const employeeRates = pgTable("employee_rates", {
  id: serial().primaryKey(),
  employee: text().notNull().unique(),
  rate: real().notNull().default(0),
});
