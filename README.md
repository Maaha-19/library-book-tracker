# Library Book Tracker

A full-stack library management system with book borrowing and return tracking.

## Features
- Add and manage books with availability tracking
- Register library members
- Borrow and return books with due dates
- View all active borrow records
- JPA entity relationships (Book, Member, BorrowRecord)

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Backend | Java 17, Spring Boot 3, Spring Data JPA, Hibernate |
| Frontend | ReactJS 18, Axios |
| Database | H2 (in-memory) |
| Tools | Maven, Git |

## How to Run

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm install && npm start
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | /api/books | List / Add books |
| GET | /api/books/search?q= | Search books |
| GET/POST | /api/members | List / Add members |
| POST | /api/borrow/borrow | Borrow a book |
| PUT | /api/borrow/return/{id} | Return a book |
| GET | /api/borrow/active | Active borrows |
