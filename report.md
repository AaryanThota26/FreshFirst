# Appointment list shows January 1, year 1 for multiple visits

## Location
HMS Medico → Appointments → Visit column
https://hms-medico-77w5.vercel.app/#appointments

## Reproduction
1. Open HMS Medico and use the Student Workspace when signed in.
2. Select **Appointments** in the left navigation.
3. Leave Date, Patient, Doctor and Status at their defaults. Wait for the table to finish loading.
4. On the first page, inspect the Visit column for several consecutive rows.
5. Return to **Overview** and inspect the Upcoming appointments table.

## Expected
Each visit should show its actual calendar date and time range. If the date is missing or invalid, the interface should display an explicit unavailable value so staff can distinguish incomplete records from real appointments.

## Actual
The appointment table displayed **Jan 1, 1** on multiple consecutive rows, with different time ranges. The Overview table also displayed **Jan 1, 1** for several upcoming appointments. This makes it difficult to determine which day the visits belong to when reviewing the schedule.

## Scope and verification
The behavior was visible during ordinary navigation in the Student Workspace. After a full browser reload, the workspace showed the sign-in screen, so I could not establish whether the same list persisted across a fresh session. I did not modify any records. The cause is unknown from the interface alone.
