# Bookstore web application — RS School Fullstack Engineering final project

Bookstore is a single-page online bookstore application built with Vanilla TypeScript. It allows users to browse a book catalog, manage their shopping cart, and complete simulated purchases.

The project was developed as part of the RS School JavaScript course.

## Live Demo

[Bookstore Application](https://bookstorestore.netlify.app/)

## Features

- Book catalog with 20 books.
- Book covers, titles, authors, and prices.
- Shopping cart management.
- Automatic cart item count and total price calculation.
- Stock availability validation.
- Cart persistence using localStorage.
- Simulated checkout with order confirmation.
- Stock updates after successful checkout.
- Client-side routing using the History API.
- Responsive layout.
- Unit and integration testing.

## Technology Stack

| Technology     | Purpose                                    |
| -------------- | ------------------------------------------ |
| TypeScript     | Application development and static typing  |
| HTML5          | Application structure                      |
| SCSS           | Styling and responsive layout              |
| Vite           | Development server and production bundling |
| Vitest         | Unit and integration testing               |
| jsdom          | DOM testing environment                    |
| ESLint         | Static code analysis                       |
| Prettier       | Code formatting                            |
| Husky          | Git hooks                                  |
| lint-staged    | Automated checks for staged files          |
| GitHub Actions | Continuous integration                     |
| Netlify        | Application deployment                     |

## Project Structure

```text
Bookstore/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
│   ├── images/
│   └── _redirects
├── src/
│   ├── data/
│   ├── router/
│   ├── store/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── view/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   └── main.ts
├── tests/
│   ├── router/
│   ├── store/
│   ├── utils/
│   └── view/
├── index.html
├── package.json
└── README.md
```

## Architecture

The application follows a modular architecture based on separation of concerns.

| Module   | Responsibility                                        |
| -------- | ----------------------------------------------------- |
| `data`   | Book catalog and mock product data                    |
| `router` | Client-side navigation and route definitions          |
| `store`  | Cart state, persistence, checkout, and business logic |
| `styles` | Global styles, reusable components, and page layouts  |
| `types`  | TypeScript interfaces                                 |
| `utils`  | Data transformation and utility functions             |
| `view`   | DOM rendering and user interaction                    |
| `tests`  | Automated application testing                         |

### Application Routing

The application uses the native History API without external routing libraries.

| Route      | Page          |
| ---------- | ------------- |
| `/`        | About Us      |
| `/catalog` | Book Catalog  |
| `/cart`    | Shopping Cart |

Navigation is handled without full page reloads. Netlify redirect rules support direct access to application routes and page refreshes.

### State Management

The shopping cart is managed by a dedicated store module.

Cart items contain a book identifier and quantity. Product information and prices are retrieved from the book catalog to avoid duplicating product data.

Cart changes are saved to localStorage, allowing users to restore their shopping cart after refreshing the application.

### Checkout

The checkout process consists of the following steps:

1. Validate cart contents.
2. Validate product availability and quantities.
3. Update product stock.
4. Clear the shopping cart.
5. Update the user interface.
6. Display order confirmation.

All cart items are validated before product stock is modified.

## Getting Started

### Prerequisites

- Node.js compatible with the project's development dependencies.
- npm.
- Git.

### Installation

Clone the repository using its GitHub URL and navigate to the project directory.

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

| Command                | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Start the development server                     |
| `npm run build`        | Compile TypeScript and create a production build |
| `npm run preview`      | Preview the production build                     |
| `npm run lint`         | Run ESLint                                       |
| `npm run lint:fix`     | Automatically fix supported linting issues       |
| `npm run format`       | Format project files with Prettier               |
| `npm run format:check` | Check code formatting                            |
| `npm test`             | Run all automated tests                          |
| `npm run test:watch`   | Run tests in watch mode                          |
| `npm run prepare`      | Initialize Husky Git hooks                       |

## Testing

The application uses Vitest and jsdom for automated testing.

The test suite covers:

- Client-side navigation.
- Shopping cart operations.
- Cart quantity and price calculations.
- localStorage persistence.
- Invalid stored cart data.
- Checkout validation.
- Stock updates.
- Checkout integration with the cart store.
- DOM component rendering.
- User interaction and interface updates.

Run all tests:

```bash
npm test
```

Run a specific test file:

```bash
npm test -- checkout.test.ts
```

## CI/CD

GitHub Actions provides continuous integration for the project.

Husky and lint-staged help maintain code quality during local development.

Netlify provides continuous deployment:

- Pull requests generate isolated deployment previews.
- Changes merged into the main branch trigger production deployments.

## Development Workflow

The project uses a feature-based Git workflow:

1. Create a GitHub issue.
2. Create a dedicated branch.
3. Implement functionality and tests.
4. Run automated checks.
5. Create a pull request.
6. Review CI results and deployment previews.
7. Merge changes into the main branch.

Project tasks are managed using a Kanban board:

```text
Backlog → Ready → In Progress → In Review → Done
```

## Known Limitations

The application is a frontend-only MVP.

- Product data is stored locally as mock data.
- Checkout does not process real payments.
- Product stock resets after a page reload.
- User authentication is not implemented.
- Order history is not available.
- Catalog search, filtering, and sorting are not implemented.

## Educational Goals

The project focuses on practicing:

- TypeScript development.
- Native DOM manipulation.
- Modular application architecture.
- State management.
- Client-side routing.
- Unit and integration testing.
- Git workflows.
- Continuous integration and deployment.
