# Simple Library API

A full-stack library management application built with a **Spring Boot** REST API and a **React** frontend.  
Developed during a Java internship at **Globant**.

## Features

- **Book management**: Create, read, update, and delete books, filter by availability, and search by title (case-insensitive).
- **Member management**: Create, read, update, and delete members, and search by email (case-insensitive).
- **Borrow & return workflow**: Borrow available books for a specific member and return borrowed books.
- **Web interface**: Simple React UI with navigation between home, books, members, add, and edit views.
- **Ready-to-use HTTP requests**: Includes `EndpointsTest.http` for quick manual API testing.

## Tech Stack

### Backend
- Java & Spring Boot (Spring Web, Spring Data JPA, Jakarta Validation)
- PostgreSQL
- Lombok
- Maven

### Frontend (`frontend/react_front`)
- React 19
- Vite 8
- React Router DOM 7
- Tailwind CSS 3

## Project Structure

```text
Simple_Library_API/
├── EndpointsTest.http                  # Sample HTTP requests for testing the API
├── src/
│   ├── main/
│   │   ├── java/com/example/SimpleLibraryAPI/
│   │   │   ├── Controllers/            # BookController, MemberController
│   │   │   ├── Models/                 # Book, Member (JPA entities)
│   │   │   ├── Repositories/           # BookRepository, MemberRepository
│   │   │   ├── Services/               # BookService, MemberService
│   │   │   └── SimpleLibraryApiApplication.java
│   │   └── resources/
│   │       └── application.properties  # Database & JPA configuration
│   └── test/
└── frontend/
    └── react_front/                    # React + Vite frontend
        ├── .env                        # API base URL (VITE_API_URL)
        ├── package.json
        └── src/
            ├── Components/             # AddComponent, BookCard, MemberCard, NavBar
            └── Pages/                  # HomePage, BooksPage, MembersPage, AddPage, EditPage
```

## Getting Started

### Prerequisites
- **Java** (compatible with your Spring Boot version) & **Maven**
- **PostgreSQL** running locally
- **Node.js** & **npm**

### 1. Database Configuration

The backend is configured to connect to PostgreSQL in `src/main/resources/application.properties`:

```properties
spring.application.name=SimpleLibraryAPI
spring.datasource.url=jdbc:postgresql://localhost:5433/my_local_db
spring.datasource.username=my_local_user
spring.datasource.password=my_super_secret_password
spring.datasource.driver-class-name=org.postgresql.Driver
spring.jpa.hibernate.ddl-auto=update
```

Make sure a PostgreSQL database matching these credentials is running, or update the properties for your local environment.

### 2. Run the Backend

From the repository root:

```bash
mvn spring-boot:run
```

The API runs at `http://localhost:8080` by default (with `@CrossOrigin(origins = "*")` enabled on both controllers).

> **Note:** `pom.xml` (and the Maven wrapper scripts) are not currently tracked in the repository, so you will need a local `pom.xml` with Spring Web, Spring Data JPA, Validation, PostgreSQL driver, and Lombok dependencies to build/run the backend.

### 3. Run the Frontend

Check `frontend/react_front/.env` (already configured for the default backend port):

```env
VITE_API_URL=http://localhost:8080
```

Install dependencies and start the Vite dev server:

```bash
cd frontend/react_front
npm install
npm run dev
```

Available frontend routes:
- `/` — Home page
- `/books` — Books list (search by title, filter available only, borrow/return, edit, delete)
- `/members` — Members list (search by email, edit, delete)
- `/:type/add` — Add a new book or member (`books` or `members`)
- `/:type/edit/:id` — Edit an existing book or member

## API Reference

### Books

| Method | Endpoint | Description | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/books` | Get all books | `200 OK` |
| `GET` | `/books/{id}` | Get a book by ID | `200 OK`, `404 Not Found` |
| `GET` | `/books/available` | Get all available books | `200 OK` |
| `GET` | `/books/search?title={title}` | Search books by title (case-insensitive) | `200 OK` |
| `POST` | `/books` | Create a new book | `201 Created` |
| `PUT` | `/books/{id}` | Update a book's title, author, and ISBN | `200 OK`, `404 Not Found` |
| `DELETE` | `/books/{id}` | Delete a book | `204 No Content`, `404 Not Found` |
| `PATCH` | `/books/{bookId}/borrow/{memberId}` | Borrow a book for a member | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `PATCH` | `/books/{bookId}/return` | Return a borrowed book | `204 No Content`, `400 Bad Request`, `404 Not Found` |

**Example request body (`POST /books` / `PUT /books/{id}`):**

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "9780743273565"
}
```

### Members

| Method | Endpoint | Description | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/members` | Get all members | `200 OK` |
| `GET` | `/members/{id}` | Get a member by ID | `200 OK`, `404 Not Found` |
| `GET` | `/members/search?email={email}` | Search members by email (case-insensitive) | `200 OK` |
| `POST` | `/members` | Create a new member | `201 Created` |
| `PUT` | `/members/{id}` | Update a member's details | `200 OK`, `404 Not Found` |
| `DELETE` | `/members/{id}` | Delete a member | `204 No Content`, `404 Not Found` |

**Example request body (`POST /members` / `PUT /members/{id}`):**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com"
}
```

## Data Models

### `Book` (`books` table)
- `id` (`Long`, auto-generated)
- `title` (`String`, required)
- `author` (`String`, required)
- `isbn` (`String`, required)
- `available` (`boolean`, defaults to `true`)
- `borrowedBy` (`Member`, nullable many-to-one relation via `member_id`)

### `Member` (`members` table)
- `id` (`Long`, auto-generated)
- `firstName` (`String`, required)
- `lastName` (`String`, required)
- `email` (`String`, required, valid email format)

## Testing the API

You can run the sample requests in `EndpointsTest.http` directly from IntelliJ IDEA's HTTP Client or the VS Code REST Client extension.
