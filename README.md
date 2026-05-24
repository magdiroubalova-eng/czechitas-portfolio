# Czechitas Playwright Test Automation

E2E test automation project built with Playwright and TypeScript as part of Czechitas Digital Academy - Testing Track 2026.

## Tech Stack
- Playwright
- TypeScript
- Page Object Model (POM)
- Faker.js for test data generation
- API setup/teardown via beforeAll/afterAll hooks

## Project Structure
tests/
pages/
LoginPage.ts
ApplicationsPage.ts
CategoryPage.ts
ApplicationFormPage.ts
create-application-parent-happy-path.spec.ts

## Test Coverage
- TC-01: Successful creation of application ("Přihláška") by Parent user - Happy Path

## Setup
1. Clone the repository
2. Run `npm install`
3. Copy `.env.example` to `.env` and fill in your `ADMIN_TOKEN`
4. Run `npx playwright install`

## Running Tests
```powershell
# Run all tests
npx playwright test

# Run specific test headed (visible browser)
npx playwright test create-application-parent-happy-path --headed

# View HTML report
npx playwright show-report
```

## Notes
- Tests create and clean up their own test data via API
- Faker.js generates random student names for each run ensuring test independence