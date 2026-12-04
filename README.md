# STC Quick Loan

Public source repository for the STC Quick Loan application.

## Loan information
- Displayed interest rate: 2% yearly.
- Loan product: Personal Loan.

The displayed rate is informational; eligibility, fees, repayment schedule, and final terms must be disclosed and confirmed before any application is submitted or approved.

## Source status
This repository is being populated from an AppDeploy source export. The exported application currently depends on AppDeploy client/backend services. It must be migrated and tested with a replacement authentication system, database, secrets configuration, and backend runtime before production deployment.

## Security
Never commit Telegram bot tokens, Telegram chat IDs, encryption keys, `.env` files, database dumps, or applicant information. Configure secrets only in the deployment provider's secret/environment settings.