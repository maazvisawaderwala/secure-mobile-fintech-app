# Secure Mobile FinTech App with Automated Threat Detection

A cross-platform React Native and Firebase mobile application featuring security-first architecture, automated QA pipelines (Selenium + Gherkin), and basic penetration auditing stubs.

## Project Structure
- `App.js`: React Native mobile application entry point containing biometric authentication, secure storage, and alert triggers.
- `package.json`: Mobile project dependencies.
- `security-testing/`:
  - `features/auth.feature`: Gherkin BDD specifications for security compliance testing.
  - `features/steps/auth_steps.py`: Automated Selenium test scripts implementing the Gherkin steps.
  - `pen_test_scanner.py`: Python utility simulating penetration scanning on backend API endpoints.

## Features
- **Secure Code**: Prevents credentials leakage by utilizing standard encryption libraries.
- **BDD Testing**: Behavior-Driven Development testing setup using Gherkin format.
- **PEN Auditing**: Automated validation of API security configurations.

## Setup Instructions

### 1. Mobile App Setup
```bash
npm install
npm run start
```

### 2. Running Security/QA Automation
Install dependencies for automation:
```bash
cd security-testing
pip install -r requirements.txt
python pen_test_scanner.py
```
To run Gherkin tests, run your test runner (e.g. `behave` or standard Python unit testing scripts).
