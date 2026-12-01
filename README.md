# Express Studio · Homework 06 · MongoDB Atlas

[![CI](https://github.com/andrii-dolzhenko/express-homework-06-mongodb/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/andrii-dolzhenko/express-homework-06-mongodb/actions/workflows/test.yml)
[![GitHub Pages](https://github.com/andrii-dolzhenko/express-homework-06-mongodb/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/andrii-dolzhenko/express-homework-06-mongodb/actions/workflows/deploy-pages.yml)
![Tests](https://img.shields.io/badge/tests-171%20passed-brightgreen)
![Line Coverage](https://img.shields.io/badge/line%20coverage-95.48%25-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-24-339933)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas-00ED64)

**[Repository](https://github.com/andrii-dolzhenko/express-homework-06-mongodb) · [Static Demo](https://andrii-dolzhenko.github.io/express-homework-06-mongodb/)**

The GitHub Pages demo is a static preview with sample documents. Run the application locally to access live MongoDB Atlas data, authentication, and server-side sessions.


Express Studio is an educational Express 5 application integrating MongoDB Atlas with an existing REST API, Passport Local authentication, server-side sessions, and server-rendered Pug and EJS pages.

Homework 06 introduces cloud database connectivity and a dedicated article library that retrieves documents from MongoDB Atlas using the official MongoDB Node.js Driver.

## Features

- **MongoDB Atlas integration:** connection to a cloud-hosted MongoDB database using the official Node.js Driver.
- **Cloud article library:** live documents retrieved from the `articles` collection and rendered using EJS.
- **Read-only database access:** application credentials are restricted to the required collection.
- **Connection management:** a reusable MongoClient is initialized before the HTTP server starts, with cleanup on startup failure and graceful shutdown.
- **Error handling:** database failures return HTTP 503, while the global error handler preserves valid client error statuses without exposing internal details.
- **Empty state:** the database page handles an empty collection gracefully.
- **Passport Local authentication:** email and password registration and login.
- **Server-side sessions:** authenticated sessions and a visit counter using express-session.
- **Password security:** passwords are hashed with bcryptjs.
- **REST API:** existing in-memory users and articles CRUD operations.
- **Server-side rendering:** responsive Pug and EJS pages.
- **Light/Dark Mode:** cookie-persisted appearance in the live application.
- **Static preview:** a GitHub Pages-compatible version using explicitly labelled sample data.
- **Automated testing:** 171 tests across 18 test files covering existing functionality, MongoDB integration, authentication, data integrity, error handling, and server lifecycle management.
- **Data minimization:** MongoDB projection retrieves only the fields required by the article library.
- **Data normalization:** unexpected or empty document fields receive safe fallback values.
- **Data integrity:** UUID-based identifiers prevent timestamp-related collisions in the in-memory REST API.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js 24 | JavaScript runtime and native watch mode |
| Express 5.3.0 | Web server, routing, and middleware |
| MongoDB Atlas | Cloud document database |
| MongoDB Node.js Driver 7.9.1 | Native database connectivity |
| Passport / passport-local | Local authentication |
| express-session | Server-side sessions |
| bcryptjs | Password hashing |
| Pug / EJS | Server-side HTML rendering |
| Vitest 5.1.2 / Supertest 7.3.2 | Automated testing |
| Vite 7 | Vitest test infrastructure |
| JSDOM | Static preview generation and validation |
| Yarn Classic | Dependency management |
| GitHub Actions | Continuous integration and static deployment |

## Architecture

```mermaid
flowchart TD
    Browser["Browser"] --> Router["Express Router"]
    Router --> Controller["Articles Controller"]
    Controller --> Database["MongoDB Node.js Driver"]
    Database --> Atlas["MongoDB Atlas"]
    Atlas --> Database
    Database --> Controller
    Controller --> Normalize["Data normalization"]
    Normalize --> EJS["EJS Template"]
    EJS --> Browser
```

The database connection is initialized in `src/config/database.mjs`.

The server lifecycle is managed by `src/config/serverLifecycle.mjs`.

The lifecycle module connects to MongoDB before accepting HTTP requests, stores the database instance in `app.locals.database`, and closes MongoClient if HTTP startup fails.

The `src/server.mjs` entry point handles process signals and invokes an idempotent shutdown function.

The Express application can be imported independently without starting an HTTP listener or opening a MongoDB connection.

The existing in-memory CRUD endpoints remain independent of the MongoDB article library.

## Installation

### Prerequisites

- Node.js 24
- Yarn Classic 1.22+
- MongoDB Atlas account
- Internet access to MongoDB Atlas

Clone the repository and install dependencies:

```bash
git clone https://github.com/andrii-dolzhenko/express-homework-06-mongodb.git
cd express-homework-06-mongodb
yarn install --frozen-lockfile
```

## MongoDB Atlas Configuration

### 1. Create a cluster

1. Sign in to [MongoDB Atlas](https://cloud.mongodb.com/).
2. Create or select a project.
3. Create a free database cluster.
4. Select a supported cloud provider and region.

The development environment uses the following configuration:

| Setting | Value |
|---|---|
| Cluster | ExpressStudio |
| Tier | Free |
| Cloud provider | AWS |
| Region | Frankfurt (eu-central-1) |
| Database | express_studio |
| Collection | articles |

The cluster name, cloud provider, and region may differ in your own environment.

### 2. Configure network access

Open **Database & Network Access** and add your current public IP address to the IP Access List.

Only trusted IP addresses should be authorized.

Avoid allowing unrestricted access from all IP addresses.

### 3. Create the database and collection

Open **Data Explorer** and create:

- Database: `express_studio`
- Collection: `articles`

Insert the following sample documents using the JSON editor:

```json
[
  {
    "title": "Getting Started with MongoDB Atlas",
    "description": "Connecting a Node.js application to a cloud database.",
    "category": "Database",
    "author": "Express Studio"
  },
  {
    "title": "Building REST APIs with Express",
    "description": "Creating modular routes, controllers, and middleware.",
    "category": "Backend",
    "author": "Express Studio"
  },
  {
    "title": "Authentication with Passport.js",
    "description": "Managing user authentication and server-side sessions.",
    "category": "Security",
    "author": "Express Studio"
  }
]
```

MongoDB automatically generates a unique `_id` for each inserted document.

### 4. Create a database user

Open **Database Users** and create a password-authenticated application user.

Apply the principle of least privilege:

- Role: `read`
- Database: `express_studio`
- Collection: `articles`

The application does not require administrative or write permissions.

### 5. Configure the connection string

Open the cluster connection dialog, select **Drivers**, and choose **Node.js**.

Copy the MongoDB connection string.

Create a local environment file:

```bash
cp .env.example .env
chmod 600 .env
```

Configure the following environment variables:

```dotenv
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/?retryWrites=true&w=majority&authSource=admin
MONGODB_DB_NAME=express_studio
```

Replace `USERNAME`, `PASSWORD`, and `CLUSTER` with your own Atlas connection details.

Special characters in the username or password must be percent-encoded when included in a connection URI.

An optional `SESSION_SECRET` can also be configured. Generate a secure value with:

```bash
openssl rand -hex 32
```

The application generates a temporary session secret if one is not provided.

Never commit the `.env` file or share database credentials.

## Running the Application

Start the development server with native Node.js watch mode:

```bash
yarn dev
```

Alternatively, start the application without automatic restart:

```bash
yarn start
```

A successful startup displays:

```text
[DATABASE] MongoDB Atlas connected
Server running at http://localhost:3000
```

Open the interactive dashboard:

- Demo: http://localhost:3000/demo
- Users: http://localhost:3000/users
- Articles: http://localhost:3000/articles
- MongoDB Atlas: http://localhost:3000/articles/database

The application requires a valid MongoDB configuration to start the live HTTP server.

If MongoDB connectivity fails or the HTTP port is unavailable, startup terminates without exposing connection credentials.

Press Ctrl+C to initiate graceful shutdown. The application stops accepting HTTP connections and closes MongoClient.

## MongoDB Article Library

### GET /articles/database

Retrieves all documents from the configured MongoDB database's `articles` collection and renders an HTML page using EJS.

The database query is performed with the official MongoDB Node.js Driver:

```javascript
const documents = await database
  .collection('articles')
  .find({}, {
    projection: {
      _id: 1,
      title: 1,
      description: 1,
      category: 1,
      author: 1
    }
  })
  .toArray()
```

The fixed query filter is independent of client-supplied URL parameters.

Projection limits the returned fields to those required by the interface.
The controller normalizes text values before rendering the page.

The query uses `toArray()` for the small educational collection. Larger datasets would benefit from bounded queries, pagination, or cursor-based processing.

The page displays:

- Actual connected database name

- Document count
- Article title
- Description
- Category
- Author
- MongoDB ObjectId

### Response behavior

| Status | Description |
|---|---|
| 200 OK | Successfully rendered database documents |
| 200 OK | Empty collection with an informative empty state |
| 503 Service Unavailable | Database instance unavailable or query failed |

Database values are escaped by EJS before being rendered into HTML.

Missing, null, whitespace-only, and unexpected non-string text fields receive appropriate fallback values. Unrelated document fields are not included in the rendered article model.

The route is registered before the parameterized `/articles/:articleId` route to avoid routing conflicts.

### Manual verification

```bash
curl -i http://localhost:3000/articles/database
```

A successful response contains HTTP 200 and server-rendered HTML.

Live verification on December 1, 2026 confirmed that all three sample documents were retrieved from the configured Atlas database and rendered successfully.

## Existing REST API

The original in-memory REST API remains available.

| Method | Path | Description |
|---|---|---|
| GET | / | Root endpoint |
| GET | /demo | Interactive dashboard |
| GET | /demo/icon | Favicon preview |
| GET | /users | Users collection or HTML page |
| POST | /users | Create a user |
| GET | /users/:userId | Read a user |
| PUT | /users/:userId | Update a user |
| DELETE | /users/:userId | Delete a user |
| POST | /users/strict | Strict-access demo |
| GET | /articles | In-memory articles or HTML page |
| POST | /articles | Create an in-memory article |
| GET | /articles/:articleId | Read an article |
| PUT | /articles/:articleId | Update an article |
| DELETE | /articles/:articleId | Delete an article |
| POST | /articles/strict | Strict-access demo |
| GET | /articles/database | MongoDB Atlas article library |

The original CRUD operations do not modify documents stored in MongoDB Atlas.

New in-memory users and articles receive UUID-based string identifiers generated with `node:crypto`.

This avoids record overwrites caused by timestamp-based identifiers when multiple records are created within the same millisecond.

## Authentication, Sessions, and Theme

| Method | Path | Description |
|---|---|---|
| POST | /auth/register | Register and authenticate |
| POST | /auth/login | Authenticate with Passport Local |
| GET | /auth/me | Return the authenticated user |
| POST | /auth/logout | Destroy the authenticated session |
| GET | /protected | Passport-protected endpoint |
| GET | /session | Increment the session counter |
| DELETE | /session | Reset the session counter |
| GET | /theme | Read the selected theme |
| POST | /theme | Update the selected theme |

The interactive dashboard demonstrates registration, sign-in, protected access, logout, session counters, and theme selection.

Authentication and session behavior from Homework 05 are preserved.

Registration validates email format and password length. Both registration and login enforce bcrypt's 72-byte UTF-8 password limit.

Concurrent registrations for the same normalized email cannot overwrite an existing account within the single-process in-memory implementation.

Successful authentication regenerates the session identifier. Logout invalidates the authenticated session, while resetting the visit counter preserves authentication.

## Automated Testing

Run the complete test suite:

```bash
yarn test
```

Run only MongoDB route tests:

```bash
yarn test src/__test__/hw06-mongodb.test.js
```

Run MongoDB connection unit tests:

```bash
yarn test src/__test__/hw06-database.test.js
```

Generate a coverage report:

```bash
yarn test:coverage
```

### Verified test results

| Test group | Passed |
|---|---:|
| Existing regression tests | 103 |
| MongoDB route integration tests | 12 |
| MongoDB connection unit tests | 6 |
| Data integrity regression tests | 2 |
| MongoDB edge-case tests | 12 |
| Authentication edge-case tests | 15 |
| HTTP error handling and security tests | 15 |
| Server lifecycle tests | 6 |
| **Total** | **171** |
| **Test files** | **18** |

The automated MongoDB tests use mocked database dependencies.

No real Atlas connection, database password, or `.env` file is required to run the test suite.

Test coverage includes:

- Successful document retrieval and HTML rendering.
- Empty collections.
- Unavailable database instances and failed queries.
- Escaping potentially unsafe HTML.
- MongoDB collection and query parameters.
- Navigation and theme behavior.
- Missing environment configuration.
- MongoClient initialization and connection cleanup.
- BSON ObjectId rendering and unexpected document field types.
- Dynamic database metadata and field projection.
- Isolation of database queries from client input.
- Concurrent REST API record creation.
- Password length and UTF-8 byte boundaries.
- Concurrent account registration and account integrity.
- Session fixation prevention and session isolation.
- HTTP 400, 413, 415, 500, and 503 error handling.
- Sensitive request logging and credential redaction.
- HTTP startup failures, occupied ports, and idempotent shutdown.

Server lifecycle tests use real local HTTP listeners on dynamically allocated ports and mocked MongoDB connections.

## Quality Assurance

### Code coverage

Coverage results verified on December 1, 2026 using Vitest 5.1.2 with the V8 provider:

| Metric | Coverage |
|---|---:|
| Statements | 93.71% |
| Branches | 85.00% |
| Functions | 100.00% |
| Lines | 95.48% |

The MongoDB connection module (`src/config/database.mjs`)
achieves 100% coverage across all four metrics.

These results apply to the files included in the Vitest coverage report.
They do not represent coverage of every file in the repository.

### Dependency security

Run the production and full dependency audits:

```bash
yarn audit --groups dependencies
yarn audit
```

Verified on December 1, 2026:

| Audit | Packages audited | Reported vulnerabilities |
|---|---:|---:|
| Production dependencies | 141 | 0 |
| All dependencies | 301 | 0 |

Audit results reflect the advisory database at the time of verification
and do not guarantee the absence of undiscovered vulnerabilities.

### HTML and CSS validation

| Validation | Result |
|---|---|
| W3C Nu HTML Checker - 7 static page types (November 30) | 0 errors, 0 warnings |
| W3C Nu HTML Checker - live MongoDB page (November 30) | 0 errors, 0 warnings |
| W3C CSS Validator - 3 stylesheet files (November 30) | 0 errors |
| Static preview validation | 10 HTML pages passed |
| Live MongoDB endpoint | HTTP 200, 3 documents rendered |
| JavaScript syntax validation | 53 files passed |
| Frozen lockfile installation | Passed |
| Unauthenticated protected endpoint | HTTP 401 |

## Static GitHub Pages Preview

The project includes a static preview generated from Express-rendered HTML.

GitHub Pages preview: [Express Studio · Homework 06](https://andrii-dolzhenko.github.io/express-homework-06-mongodb/)

Build and validate it locally:

```bash
node scripts/build-pages-preview.mjs
node scripts/check-pages-preview.mjs
```

The generated `.pages-dist` directory contains 10 validated HTML pages.

The build uses synthetic database fixtures and does not connect to MongoDB Atlas.

| Feature | Live Express | Static Preview |
|---|---|---|
| Real MongoDB documents | Yes | No |
| Sample database documents | No | Yes |
| Passport authentication | Yes | Disabled |
| Server-side sessions | Yes | Disabled |
| REST API mutations | Yes | Disabled |
| Light/Dark switching | Yes | Client-side preview |
| Server-side theme cookies | Yes | No |

Static database documents are explicitly labelled as sample data.

GitHub Pages cannot execute the Express backend or access MongoDB through the server-side driver. Run the application locally to verify the full functionality.

## Continuous Integration

GitHub Actions workflows are configured to:

- Install dependencies using the frozen Yarn lockfile.
- Check JavaScript syntax.
- Run the automated test suite.
- Build and validate the static preview.
- Deploy the static preview to GitHub Pages when configured.

The CI and static preview workflows do not require MongoDB Atlas credentials.

## Project Structure

```text
express-homework-06-mongodb/
├── .github/
│   └── workflows/
├── scripts/
│   ├── build-pages-preview.mjs
│   ├── check-pages-preview.mjs
│   └── pages-preview.js
├── src/
│   ├── __test__/
│   │   ├── hw06-auth-edge-cases.test.js
│   │   ├── hw06-data-integrity.test.js
│   │   ├── hw06-database.test.js
│   │   ├── hw06-error-security.test.js
│   │   ├── hw06-mongodb-edge-cases.test.js
│   │   ├── hw06-mongodb.test.js
│   │   ├── hw06-server-lifecycle.test.js
│   │   └── ... (existing regression tests)
│   ├── config/
│   │   ├── database.mjs
│   │   ├── passport.mjs
│   │   ├── serverLifecycle.mjs
│   │   └── theme.mjs
│   ├── controllers/
│   ├── data/
│   ├── middlewares/
│   ├── public/
│   │   ├── css/
│   │   ├── js/
│   │   ├── favicon.ico
│   │   └── favicon.svg
│   ├── routes/
│   ├── utils/
│   ├── views/
│   │   ├── articles/
│   │   │   ├── database.ejs
│   │   │   ├── details.ejs
│   │   │   └── list.ejs
│   │   ├── users/
│   │   ├── demo.pug
│   │   └── demo-icon.pug
│   ├── app.mjs
│   └── server.mjs
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── yarn.lock
```

The tree highlights the main project components.

## Security and Limitations

- Database credentials are stored in environment variables.
- The application database user has read-only access to the required collection.
- MongoDB Atlas network access is restricted to authorized IP addresses.
- Database error responses do not expose internal connection details.
- MongoDB projection restricts the fields retrieved by the article library.
- Request logging omits query strings and redacts recognized sensitive body fields.
- Internal server error responses and generic error logs omit raw exception messages.
- The local `.env` file uses restrictive file permissions and is excluded from version control.
- EJS escapes rendered database fields.
- Authentication passwords are hashed with bcrypt.
- Authentication accounts and the original REST API records remain in memory.
- The session cookie is named `hw06.sid`.
- Express MemoryStore is used for educational purposes only.
- The legacy Basic authorization middleware is a coursework demonstration, not a production authentication mechanism.
- Account uniqueness is enforced within a single application process.
- Full-collection retrieval with `toArray()` is intended for the small sample dataset.
- Graceful shutdown does not currently enforce a forced termination deadline.
- Production deployment would require HTTPS, persistent account and session storage, and additional security controls.
- GitHub Pages is a static visual preview, not a live backend deployment.

---

Copyright © 2026 Andrii Dolzhenko. All Rights Reserved.
