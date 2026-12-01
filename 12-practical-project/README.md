# Practical Project - Books REST API

A small REST-style API that demonstrates resource naming, CRUD operations, HTTP methods, JSON representations, validation and status codes.

## Run
From the repository root:
```bash
npm install
npm start
```
The API runs at `http://localhost:3000`.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/books` | List books |
| GET | `/api/v1/books/:id` | Retrieve one book |
| POST | `/api/v1/books` | Create a book |
| PUT | `/api/v1/books/:id` | Replace a book |
| PATCH | `/api/v1/books/:id` | Partially update a book |
| DELETE | `/api/v1/books/:id` | Delete a book |

## Test with cURL
```bash
curl -i http://localhost:3000/api/v1/books
curl -i http://localhost:3000/api/v1/books/1
curl -i "http://localhost:3000/api/v1/books?author=martin&page=1&limit=5"

curl -i -X POST http://localhost:3000/api/v1/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Refactoring","author":"Martin Fowler","year":2018}'

curl -i -X PATCH http://localhost:3000/api/v1/books/1 \
  -H "Content-Type: application/json" \
  -d '{"year":2025}'

curl -i -X DELETE http://localhost:3000/api/v1/books/1
```

## Status codes demonstrated
- `200 OK` - successful retrieval/update
- `201 Created` - resource created
- `204 No Content` - resource deleted
- `400 Bad Request` - invalid ID, JSON or input
- `404 Not Found` - resource does not exist
- `500 Internal Server Error` - unexpected server failure

## Limitations
This is an educational file-backed API. It is not production-ready: it has no authentication, authorization, database, concurrent-write protection, rate limiting, comprehensive schema validation or deployment hardening. Do not store real personal data in it.
