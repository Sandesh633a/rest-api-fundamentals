# REST API Fundamentals

A hands-on learning repository covering REST architecture, its constraints, HTTP methods, resource naming, API safety, status codes and a practical RESTful API.

## Syllabus
1. Introduction to REST APIs
2. What is REST?
3. The Six REST Constraints
4. REST Quick Tips
5. HTTP Methods
6. Resource Naming
7. Safety Related to APIs
8. HTTP Status Codes
9. REST API Concept Overview

## Additional practical concepts
- REST resources and representations
- JSON request and response bodies
- CRUD operations
- Path parameters and query parameters
- Request validation and error responses
- Pagination, filtering and sorting
- API versioning
- Idempotency and safe methods
- CORS and basic security considerations

## Tech stack
- JavaScript
- Node.js
- Express
- JSON
- cURL / Postman

## Setup
```bash
npm install
npm start
```
The API runs at `http://localhost:3000`.

## Try the API
```bash
# List resources
curl -i http://localhost:3000/api/v1/books

# Get one resource
curl -i http://localhost:3000/api/v1/books/1

# Filter and paginate
curl -i "http://localhost:3000/api/v1/books?author=martin&page=1&limit=5"

# Create a book
curl -i -X POST http://localhost:3000/api/v1/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code","author":"Robert C. Martin","year":2008}'

# Replace a book
curl -i -X PUT http://localhost:3000/api/v1/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title","author":"Updated Author","year":2024}'

# Partially update a book
curl -i -X PATCH http://localhost:3000/api/v1/books/1 \
  -H "Content-Type: application/json" \
  -d '{"year":2025}'

# Delete a book
curl -i -X DELETE http://localhost:3000/api/v1/books/1
```

## Repository structure
Each numbered directory maps to a syllabus topic or a useful extension. Markdown files explain concepts, JavaScript files demonstrate behavior, and the practical project combines the concepts in a working API.

## Learning outcomes
After working through this repository, I can explain REST and its architectural constraints, design resource-oriented URLs, choose appropriate HTTP methods, understand safety and idempotency, use status codes, and implement and test a JSON-based REST API.

## Important notes
- REST is an architectural style, not a protocol or a framework.
- HTTP is commonly used to implement REST APIs, but not every HTTP API is RESTful.
- A method being safe is different from being idempotent.
- This repository is an educational example, not a production-ready service.
