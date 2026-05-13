CREATE TABLE "employee_rates" (
	"id" serial PRIMARY KEY,
	"employee" text NOT NULL UNIQUE,
	"rate" real DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "timecard_entries" (
	"id" serial PRIMARY KEY,
	"employee" text NOT NULL,
	"week_key" text NOT NULL,
	"day_name" text NOT NULL,
	"hours" real DEFAULT 0 NOT NULL,
	"job_type" text,
	"customer_address" text,
	"description" text,
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "timecard_entries_employee_week_key_day_name_unique" UNIQUE("employee","week_key","day_name")
);
