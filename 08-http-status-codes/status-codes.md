# 08 - HTTP Status Codes

HTTP status codes are grouped into five classes.

## 1xx - Informational
- `100 Continue`

## 2xx - Successful
- `200 OK` - request succeeded.
- `201 Created` - resource created.
- `202 Accepted` - request accepted for processing.
- `204 No Content` - succeeded with no response content.

## 3xx - Redirection
- `301 Moved Permanently`
- `302 Found`
- `304 Not Modified`

## 4xx - Client errors
- `400 Bad Request`
- `401 Unauthorized` - authentication is required or failed.
- `403 Forbidden` - server refuses the request.
- `404 Not Found`
- `405 Method Not Allowed`
- `409 Conflict`
- `422 Unprocessable Content`
- `429 Too Many Requests`

## 5xx - Server errors
- `500 Internal Server Error`
- `501 Not Implemented`
- `502 Bad Gateway`
- `503 Service Unavailable`
- `504 Gateway Timeout`

## REST API examples
- Successful GET: `200`
- Successful creation: `201`, often with a `Location` header.
- Successful deletion with no body: `204`
- Invalid request data: `400` or `422`, depending on API design.
- Missing resource: `404`

Choose codes based on their defined semantics and document consistent API behavior.
