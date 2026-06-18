// ==========================================
// EXERCISE 7: TEMPORAL API (Dates & Timezones)
// ==========================================

// Import Temporal polyfill (needed for Node.js)
import { Temporal } from "@js-temporal/polyfill";


// -------------------------------
// 1. Instant = exact moment in time (UTC)
// -------------------------------

// This is like C# DateTime.UtcNow
const enrollmentApprovedAt: Temporal.Instant =
  Temporal.Now.instant();

// Explanation:
// - Stores exact timestamp
// - No timezone confusion
// - Same value worldwide


console.log("Enrollment approved at (UTC):", enrollmentApprovedAt.toString());


// -------------------------------
// 2. PlainDate = date only (no time)
// -------------------------------

// Example: course start date (no timezone needed)
const courseStartDate: Temporal.PlainDate =
  Temporal.PlainDate.from("2026-09-01");

// Explanation:
// - ONLY date (year-month-day)
// - No time
// - No timezone issues

console.log("Course starts on:", courseStartDate.toString());


// -------------------------------
// 3. ZonedDateTime = local time conversion
// -------------------------------

// Convert UTC instant into local timezone display
const localTime = enrollmentApprovedAt.toZonedDateTimeISO("Africa/Addis_Ababa");

// Explanation:
// - Converts UTC → local wall clock time
// - Useful for UI display

console.log("Local time (Addis Ababa):", localTime.toString());


// -------------------------------
// 4. Duration example (time difference)
// -------------------------------

// Suppose deadline is 7 days from now
const deadline = Temporal.Now.plainDateISO().add({ days: 7 });

// Today
const today = Temporal.Now.plainDateISO();

// Difference calculation
const daysLeft = deadline.since(today, { largestUnit: "days" });

console.log("Assignment deadline:", deadline.toString());
console.log("Days left:", daysLeft.days, "days");


// -------------------------------
// 5. Summary (important concept check)
// -------------------------------

/*
✔ Instant = exact UTC timestamp (events happening)
✔ PlainDate = date only (no time zone issues)
✔ ZonedDateTime = local display time
✔ Duration = time difference calculations
*/