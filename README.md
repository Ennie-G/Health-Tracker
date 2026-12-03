# Health Screening Register

A lightweight, browser-based health screening register for recording and reviewing basic participant measurements.

The application runs entirely in the browser and stores saved records locally with `localStorage`. No server or account is required.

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

Records are stored in the browser under the local storage key:

```text
health-screening-records
```

Data remains in the browser profile that created it. Clearing browser storage or using a private browsing session may remove or prevent access to saved records.

## Privacy

- Participant data is not sent to a server.
- Records remain on the current device and browser profile.
- Anyone with access to the browser profile may be able to view or delete records.

## Requirements

- A modern desktop or mobile web browser
- JavaScript enabled
- Browser support for `localStorage`

The interface includes responsive layouts and supports light and dark color schemes.
