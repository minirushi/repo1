# Code Security Scanner

This is a prototype web application built for a hackathon. It allows users to scan their code for basic security vulnerabilities by uploading a ZIP file or providing a public GitHub repository URL. The results are displayed in a clean, easy-to-understand dashboard.

## Features

- **ZIP Upload**: Scan projects by uploading a `.zip` archive.
- **GitHub URL**: Scan public repositories directly from their URL.
- **Regex-Based Scanning**: Uses a configurable set of regex rules to find potential security issues.
- **Severity Levels**: Issues are categorized as `Critical`, `High`, `Medium`, or `Low`.
- **Clean Dashboard**: A modern, dark-themed UI to display scan results clearly.
- **Automated Tests**: End-to-end tests built with Playwright to ensure functionality.

## Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: Node.js, Express
- **File Handling**: `multer` for uploads, `adm-zip` for extraction
- **Git Cloning**: `simple-git`
- **Testing**: Playwright

## Folder Structure

```
/project-root
  /frontend          # Next.js frontend application
    /pages
    /components
    ...
  /backend           # Node.js Express backend server
    server.js
    scanner.js
    rules.json
    ...
  /tests             # Playwright E2E tests
    /fixtures
    scan.spec.js
    playwright.config.js
  README.md
```

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- Node.js (v16 or later)
- npm

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd <your-repo-url>
```

### 2. Install Backend Dependencies

Navigate to the backend folder and install the required packages.

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Navigate to the frontend folder and install the required packages.

```bash
cd ../frontend
npm install
```

### 4. Run the Backend Server

The backend runs on `http://localhost:3001`.

```bash
cd ../backend
npm start
```

You should see the message: `Backend server listening at http://localhost:3001`

### 5. Run the Frontend Application

In a new terminal, run the frontend development server. It will be available at `http://localhost:3000`.

```bash
cd ../frontend
npm run dev
```

You can now open your browser and navigate to `http://localhost:3000` to use the application.

## Running the Tests

The project includes end-to-end tests built with Playwright. These tests simulate user actions like uploading a file and verifying the scan results.

### 1. Install Playwright Browsers

This command only needs to be run once.

```bash
npx playwright install
```

### 2. Run the Tests

Make sure the backend and frontend servers are **not** running. The Playwright configuration (`tests/playwright.config.js`) is set up to automatically start the frontend dev server for you. The backend must be running manually.

First, start the backend:
```bash
cd backend
npm start
```

Then, in a separate terminal, run the tests from the root directory:
```bash
npx playwright test
```

You can view the test results in the `playwright-report` folder that gets generated.
```bash
npx playwright show-report
```
