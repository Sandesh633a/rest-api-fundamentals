# 11 - API Design Best Practices

## Filtering, sorting and pagination
```text
GET /api/v1/books?author=martin
GET /api/v1/books?sort=title
GET /api/v1/books?page=2&limit=10
```

## Versioning
A common approach is URI versioning:
```text
/api/v1/books
/api/v2/books
```
Versioning strategy should be documented and applied consistently.

## Consistent error format
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid data"
  }
}
```

## Documentation
Document:
- Endpoint and HTTP method
- Path and query parameters
- Request headers and body schema
- Successful response schema
- Possible status codes and error formats
- Authentication requirements
- Rate limits and pagination behavior

## CORS
Cross-Origin Resource Sharing is a browser security mechanism controlling whether a web page can access resources from another origin. CORS configuration is not a substitute for authentication or authorization.
