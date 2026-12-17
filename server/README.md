# EMI Calculator – Server

Ktor (Kotlin) server that calculates the Equated Monthly Installment (EMI) of a loan.

## Requirements

- JDK 17 or newer

## Run

```bash
./gradlew run
```

The server starts on http://localhost:8080.

## Test

```bash
./gradlew test
```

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

Response `400 Bad Request` when the input is not valid:

```json
{ "errors": ["Loan amount must be a positive number"] }
```

Validation rules:
- `loanAmount` must be greater than 0
- `yearlyInterestRate` must be greater than 0 and at most 100
- `loanTermYears` must be a whole number from 1 to 30

Example with curl:

```bash
curl -X POST http://localhost:8080/api/emi/calculate \
  -H "Content-Type: application/json" \
  -d '{"loanAmount": 250000, "yearlyInterestRate": 4.5, "loanTermYears": 30}'
```
