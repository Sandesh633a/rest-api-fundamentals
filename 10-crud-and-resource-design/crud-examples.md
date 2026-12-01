# 10 - CRUD and Resource Design

CRUD means Create, Read, Update and Delete.

| CRUD operation | HTTP method | Example |
|---|---|---|
| Create | POST | `POST /books` |
| Read collection | GET | `GET /books` |
| Read one | GET | `GET /books/5` |
| Replace | PUT | `PUT /books/5` |
| Partial update | PATCH | `PATCH /books/5` |
| Delete | DELETE | `DELETE /books/5` |

## Example request body
```json
{
  "title": "Domain-Driven Design",
  "author": "Eric Evans",
  "year": 2003
}
```

A resource-oriented API uses a consistent URL for the resource and lets the HTTP method communicate the intended operation.
