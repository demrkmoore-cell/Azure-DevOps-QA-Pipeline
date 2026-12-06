# Azure DevOps QA Pipeline

A cross-platform QA automation project demonstrating how to configure an Azure DevOps CI/CD pipeline to execute TypeScript and Playwright tests across Linux, Windows, and macOS environments.

## Project Goals

- Configure an Azure Pipelines YAML workflow.
- Execute browser automation across multiple operating systems.
- Integrate TypeScript static checks into the pipeline.
- Publish JUnit test results.
- Generate HTML test reports and pipeline artifacts.
- Demonstrate automated test execution and CI failure handling.

## Technology Stack

- TypeScript
- Playwright Test
- Node.js 22 LTS (pipeline runtime)
- Azure DevOps Pipelines
- YAML
- Git and GitHub

## Cross-Platform Pipeline

The Azure Pipelines matrix defines three hosted-agent environments:

| Operating System | Azure Pipelines Agent |
|---|---|
| Linux | ubuntu-latest |
| Windows | windows-latest |
| macOS | macOS-latest |

## Pipeline Workflow

Each matrix job is configured to:

1. Check out the repository.
2. Install Node.js 22 LTS.
3. Install dependencies using `npm ci`.
4. Install Chromium and required browser dependencies.
5. Run TypeScript type checking.
6. Execute Playwright tests.
7. Publish JUnit test results.
8. Publish the HTML test report as a pipeline artifact.

## Automated Test Coverage

The project contains 20 Playwright tests across six test suites.

| Test suite | Tests | Coverage |
|---|---:|---|
| Smoke tests | 3 | Homepage availability, title, documentation access |
| Navigation tests | 3 | Docs navigation, API link, Discord destination |
| Documentation tests | 3 | Installation heading, Node.js option, framework introduction |
| Search tests | 3 | Search panel, relevant results, result selection |
| Browser behavior tests | 3 | Page reload, browser back, browser forward |
| Responsive tests | 5 | Homepage and documentation headings at desktop, tablet, and mobile viewport sizes |
| **Total** | **20** | |

## Local Verification

Verified locally on Linux:

- Playwright: 20 tests passed in the full test run.
- TypeScript: `npm run typecheck` passed.
- Dependency audit: `npm audit` reported 0 vulnerabilities.

The Azure Pipelines YAML defines Linux, Windows, and macOS jobs. Execution on Azure-hosted agents has not yet been verified.

## Running Locally

Install dependencies:

    npm ci

Install the Playwright Chromium browser:

    npx playwright install chromium

Run TypeScript checks:

    npm run typecheck

Run Playwright tests:

    npm test

Open the HTML report:

    npm run test:report
