# Appointment list shows January 1, year 1 for multiple visits

## Location
HMS Medico → Appointments → Visit column
https://hms-medico-77w5.vercel.app/#appointments

## Reproduction
1. Open HMS Medico in Codex and wait for the Student Workspace to load.
2. Select **Appointments** in the left navigation.
3. Leave Date, Patient, Doctor and Status at their defaults. Wait for the appointment table.
4. Inspect the Visit column on the first page.
5. Select **Overview**, then return to **Appointments** and inspect the same column again.

## Expected
Each visit should show its actual calendar date and time range. If a date is missing or invalid, the interface should clearly indicate that it is unavailable so staff can distinguish incomplete records from scheduled visits.

## Actual
The first page displayed “Jan 1, 1” on all ten rows after returning to Appointments. The initial visit also showed the same date across multiple rows. Several rows had different time ranges. The Overview page showed the same date in its Upcoming appointments table.

This makes the schedule difficult to interpret because the displayed year does not identify a plausible current visit date.

## Verification limits
The issue repeated during ordinary navigation in the available Student Workspace session. A previous full reload returned to the sign-in screen, so persistence across a fresh authenticated session remains unverified. No records were changed. The underlying cause is unknown.
