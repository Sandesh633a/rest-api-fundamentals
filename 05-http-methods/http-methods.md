# 05 - HTTP Methods in REST APIs

| Method | Typical purpose | Safe? | Idempotent? |
|---|---|---:|---:|
| GET | Retrieve a representation | Yes | Yes |
| HEAD | Retrieve headers corresponding to GET | Yes | Yes |
| POST | Submit data / create subordinate resource | No | No, generally |
| PUT | Create or replace target resource | No | Yes |
| PATCH | Apply partial modification | No | Not necessarily |
| DELETE | Remove target resource | No | Yes |
| OPTIONS | Discover communication options | Yes | Yes |

## Safe vs idempotent
- Safe: the method is defined as read-only in its intended semantics.
- Idempotent: repeating the same request has the same intended effect as making it once.
- Idempotency does not require identical response codes or response bodies on every repetition.

## Example requests
```http
GET /books/42
POST /books
PUT /books/42
PATCH /books/42
DELETE /books/42
```

The server should implement method semantics consistently and document any application-specific behavior.
