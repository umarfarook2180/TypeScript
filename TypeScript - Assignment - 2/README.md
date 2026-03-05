
# Team Member Directory & Availability Tracker

This is a complete solution for **Assignment 2: Team Member Directory & Availability Tracker**.

## How to run (no build required)
1. Open `index.html` in any modern browser (Chrome/Edge/Firefox).
2. You will see the computed results rendered on the page, and the same details logged in **DevTools Console**.

> A prebuilt JavaScript file is included in `dist/teamTracker.js` so you **do not** need to compile TypeScript to preview.

## Optional: Build from TypeScript
If you have Node.js and TypeScript locally:

```bash
npm i -g typescript  # or: npx tsc --version
npx tsc             # emits dist/teamTracker.js from teamTracker.ts
```

## Project Structure
```
/team-availability-tracker/
├── index.html
├── teamTracker.ts
├── tsconfig.json
├── README.md
└── dist/
    └── teamTracker.js
```

## What this implements
- Strongly-typed **interfaces**, **type aliases**, and **enums** (Role, Department)
- Utility functions with clear input/output types:
  - `getAvailableMembers(team)`
  - `filterByDepartment(team, dept)`
  - `calculateAverageAvailability(team)`
  - `listMembersWithSkill(team, skill)`
  - `groupByRole(team)`
- **Expected outputs**:
  - Total members
  - Available members
  - Members in Engineering
  - Average availability
  - Members with skill "TypeScript"
  - Grouped-by-role object
- **Bonus**:
  - `SkillMatrix` type and `getSkillMatrix(team)`
  - `availabilityList: [string, number][]` (tuple list)

## Notes
- The solution keeps grouping keys stable by using **string enums** for `Role` so that `groupByRole` returns a complete object with all roles pre-initialized.
- `listMembersWithSkill` is **case-insensitive** and de-duplicates skill names in the matrix by normalizing to lowercase.
