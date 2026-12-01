# 09 - REST API Concept Overview

## End-to-end example
A library application exposes a collection of books.

### Retrieve books
```http
GET /api/v1/books HTTP/1.1
Accept: application/json
```

Possible response:
```http
HTTP/1.1 200 OK
Content-Type: application/json

[
  {"id":1,"title":"The Pragmatic Programmer","author":"Andrew Hunt"},
  {"id":2,"title":"Clean Code","author":"Robert C. Martin"}
]
```

### Create a book
```http
POST /api/v1/books HTTP/1.1
Content-Type: application/json

{"title":"Refactoring","author":"Martin Fowler","year":2018}
```

Possible response:
```http
HTTP/1.1 201 Created
Location: /api/v1/books/3
Content-Type: application/json

{"id":3,"title":"Refactoring","author":"Martin Fowler","year":2018}
```

## Key takeaway
A REST-style design identifies resources, uses a uniform interface, communicates through representations and follows the REST constraints. JSON is a common representation format; HTTP is a common application protocol used to transfer it.
