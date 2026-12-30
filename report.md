# Appointment dates display as January 1, year 1

## Page
HMS Medico → Appointments
https://hms-medico-77w5.vercel.app/#appointments

## Steps to reproduce
1. Open the hospital workspace in Codex.
2. When the Student Workspace is available, select Appointments in the sidebar.
3. Leave the filters at their default values and wait for the appointment table to load.
4. Read the Visit column in the first page of results. Several consecutive rows show “Jan 1, 1” alongside a time range.
5. Navigate away and return to the list while the workspace session is active to check the display again.

## Expected
The Visit column should show a valid, meaningful appointment date and its corresponding time range. If a date is missing or cannot be parsed, the interface should identify it as unavailable so staff can distinguish it from a scheduled visit.

## Actual
Multiple rows displayed “Jan 1, 1” as the date, including cancelled appointments with different time ranges. The Overview page also showed this date in its Upcoming appointments table. The displayed year makes the entries difficult to interpret when reviewing the schedule.

A full browser reload returned the workspace to a sign-in screen, so I could not verify persistence across a fresh session. I did not change any records. The issue was observed while reading the existing lists.
