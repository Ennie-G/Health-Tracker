# Health Screening Register

A lightweight, browser-based health screening register for recording and reviewing basic participant measurements.

The application is hosted on Vercel and uses a Neon PostgreSQL database for shared records. No account is required by participants.

## Features

- Add screening records for participants
- Capture:
  - Name
  - Screening date
  - Gender
  - Systolic and diastolic blood pressure
  - Weight
  - Height
  - Blood sugar
  - Temperature
- Automatically calculate BMI and classify it as:
  - Underweight
  - Normal
  - Overweight
  - Obese
- Categorize blood pressure, blood sugar, and temperature readings
- View all saved records in a table
- Delete records individually
- Review an overview of screening totals and averages
- Identify participants who may need attention for high or low readings

## How to Use

1. Open `Health Screening Register.html` in a modern web browser.
2. Select the **Add record** tab.
3. Complete every field in the screening form.
4. Enter weight and height to calculate the participant's BMI.
5. Select **Save record**.
6. Open **Records** to view or delete saved entries.
7. Open **Overview** to view summary statistics and participant lists.

## Reading Categories

### BMI

| BMI | Category |
| --- | --- |
| Below 18.5 | Underweight |
| 18.5–24.9 | Normal |
| 25.0–29.9 | Overweight |
| 30.0 or above | Obese |

### Blood Pressure

- **High:** Systolic 140 mmHg or above, or diastolic 90 mmHg or above
- **Low:** Systolic below 90 mmHg, or diastolic below 60 mmHg
- **Normal:** Other readings

### Blood Sugar

- **Low:** Below 3.9 mmol/L
- **High:** Above 7.8 mmol/L
- **Normal:** 3.9–7.8 mmol/L

### Temperature

- **Low:** Below 36.1°C
- **High:** 37.5°C or above
- **Normal:** 36.1–37.4°C

> These categories are provided for general screening support only. They are not a substitute for professional medical advice or diagnosis.

## Data Storage

Records are stored in the Neon PostgreSQL database configured for the application. The `/api/records` Vercel serverless function creates the `screening_records` table automatically and handles record creation, retrieval, and deletion.

The Vercel project requires the Neon connection string as an environment variable:

```text
DATABASE_URL
```

The API also accepts `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, or `NEON_DATABASE_URL` if those names are supplied by the integration.

The recommended setup is to use the Neon Vercel integration, which creates and supplies this variable automatically.

## Privacy

- Participant data is sent to the Vercel API and stored in Neon.
- Anyone with access to the application can currently view and delete records.
- Use Neon access controls and a Vercel environment variable rather than placing database credentials in browser code.

## Requirements

- A modern desktop or mobile web browser
- JavaScript enabled
- A Neon project and database connection string

The interface includes responsive layouts and supports light and dark color schemes.
