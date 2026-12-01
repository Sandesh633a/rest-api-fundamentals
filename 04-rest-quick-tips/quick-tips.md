# 04 - REST Quick Tips

Practical design guidelines:

1. Model URLs around resources (nouns), not actions.
2. Use plural collection names consistently, e.g. `/books`.
3. Use HTTP methods to express the operation.
4. Use path parameters to identify a resource: `/books/42`.
5. Use query parameters for filtering, sorting and pagination.
6. Return meaningful HTTP status codes.
7. Use JSON consistently when it is the chosen representation.
8. Validate request data on the server.
9. Keep error responses predictable and useful without leaking internals.
10. Use HTTPS for APIs exposed over networks.
11. Document endpoints, parameters, schemas and error cases.
12. Version APIs deliberately when compatibility requires it.

## Example
Prefer:
```http
DELETE /api/v1/books/42
```
Rather than:
```http
GET /api/v1/deleteBook?id=42
```

These are practical conventions, not a substitute for understanding REST's architectural constraints.
