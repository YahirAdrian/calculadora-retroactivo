# About this project

This project is a calculator of retroactive salary of workers by hourly salary and total earned in every fortnight. Users input their salary listed in their payroll sheet and their retroactive salary is calculated.

## Application Details
- Type: Single Page Application (SPA)
- Language: Spanish (all UI labels, text, and placeholders)

## Tech Stack
- React v19.2.14
- TypeScript v~5.9.3
- Vite v^8.0.1
- TailwindCSs v^4.2.2

## Calculation of retroactive salary and user workflow

### Input variables
Workers can calculate their retroactive salary by entering their concepts described in their payroll: fortnight_salary and days_off salary. These two input values are input for every fortnight they worked. They can add as many fortnight columns they need.

Other two additional variables such as hourly_salary and new_hourly_salary will be used to calculate output variables, but still editable for users. These variables will be located outside of the table for configuration.

So the input variables remain like this:

| Variable              | Description                                       |
|-----------------------|---------------------------------------------------|
| fortnight_number      | Fortnight number. Autoincrement value             |  
| fortnight_salary      | total salary earned from the hours worked         |
| off_salary            | total salary earned from the paid days off        |
| hourly_salary         | Hourly salary to be multiplied by hours worked    |
| new_hourly_salary     | New hourly salary to be multiplied by hours worked|

### Formulas to calculate output variables

- Stats > hours_worked = fortnight_salary / hourly_salary
- Stats > average_hours = hours_worked / 12
- Summary > salary_difference = new_hourly_salary - hourly_salary
- Retroactive > retroactive_hours = hours_worked * salary_difference
- Retroactive > retroactive_off_hours = average_hours_ * salary_difference * 2
- Summatory > total_retroactive_hours = SUM(retroactive_hours)
- Summatory > total_retroactive_off_hours = SUM(retroactive_off_hours)
- Summary > total_hours = SUM(hours_worked) + (SUM(average_hours)*2)
- Summary > estimated_retroactive = total_retroactive_hours + total_retroactive_off_hours

These output variables have been calculated before in an spreadsheet table (as seen in @src/spreadsheet_table.png). Each fortnight creates a new row of the table. Users input the first two columns in the category of "Ingresos", then Stats output variables are calculated. Next, Retroactive variables are calculated. After that, Summatory variables are calculated. Finally, the summary variables are calculated, with the execption of Summary > salary_difference, which is needed to calculate other variables, so it remains in the order of the specification in this doc.

## User interface

The user interface will follow the spreadsheet table structure, but it will be adapted to look like a desktop and specially a mobile web application, so all the variables should be easily located across the UI.

Color Schema: White & Blue with Orange accent
- Primary: Blue (Tailwind blue scale) — used for main actions, headers, links
- Accent: Orange (Tailwind orange scale) — used for highlights, important results, secondary actions
- Neutrals: Gray scale for text and borders
- Background: White
Keep a clean UI.

## Workflow
We're using Spec-Driven Development to build this application. Therefore the working flow will be like this: 1. Plan, 2. I revise your code or changes you plan to do 3. Perform if accepted or re-plan if rejected 4. Add new specification if necessary.