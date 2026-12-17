# EMI Calculator

Calculates the Equated Monthly Installment (EMI) for a home, car or personal loan.

The project has two parts:

- [`server/`](server) is a Ktor (Kotlin) REST API that validates the input and calculates the EMI.
- [`webApp/`](webApp) is a React + TypeScript app with a form that validates the input and shows the result.

## Requirements

- JDK 17 or newer (Gradle is included through the wrapper)
- Node.js 20 or newer

## Getting started

Start the server first, then the webApp, each in its own terminal.

**1. Server**

```bash
cd server
./gradlew run
```

The server runs on http://localhost:8080.

**2. WebApp**

```bash
cd webApp
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server forwards every `/api` call to the server on port 8080.

## Running the tests

```bash
cd server && ./gradlew test
cd webApp && npm test
```

The webApp also has `npm run lint` and `npm run build`.

## Validation

Both the webApp and the server check the input. The webApp gives direct feedback, and the server makes sure no invalid request is calculated.

| Field                | Rule                                       |
|----------------------|--------------------------------------------|
| Loan amount          | Greater than 0                             |
| Yearly interest rate | Greater than 0 and at most 100             |
| Loan term            | A whole number of years, from 1 to 30      |

Extra rules in the webApp:
- The loan amount is written in Dutch notation: a dot groups thousands and a comma starts the decimals. `12.000` is 12000 and `12.000,50` is 12000.5. A badly grouped amount, like `12.00`, gives a format error.
- The loan amount can have at most 2 decimals.
- The interest rate accepts both `4,5` and `4.5`.
- A field only shows an error after the user has typed in it.
- The Calculate button is only enabled when all fields are valid.

## API

`POST /api/emi/calculate`

Request:

```json
{ "loanAmount": 250000, "yearlyInterestRate": 4.5, "loanTermYears": 30 }
```

Response `200 OK`:

```json
{ "emi": 1266.71 }
```

Response `400 Bad Request`, with every validation error at once:

```json
{ "errors": ["Loan amount must be a positive number"] }
```

A body that is missing or not valid JSON also gives a `400`. Unexpected errors give a `500` with a general message.

Try it with curl:

```bash
curl -X POST http://localhost:8080/api/emi/calculate \
  -H "Content-Type: application/json" \
  -d '{"loanAmount": 250000, "yearlyInterestRate": 4.5, "loanTermYears": 30}'
```

## Tech stack
- **Server:** Kotlin 2.5, Ktor 3.6, Koin 4.2 for dependency injection, kotlinx.serialization, JUnit via `kotlin.test`
- **WebApp:** React 19, TypeScript, Vite, axios, CSS Modules, Vitest with Testing Library, oxlint

## Choices
- **Validation on both sides.** The webApp validates for a quick response. The server validates again, because it should never trust its input.
- **All errors at once.** The server returns every validation error in one response, so the user can fix everything in one go.
- **A Vite proxy instead of a hard-coded server URL.** The webApp calls `/api/...` on its own origin. In development Vite forwards that to the server. The server also allows CORS from `localhost:5173`.
- **CSS Modules.** Every component has its own `<Name>.module.css`, so styles cannot leak between components.
- **Extra input validations in webApp** The webApp has extra restrictions on input as format. In production server should also have those requirements.
