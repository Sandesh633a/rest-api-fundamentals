# 07 - Safety Related to APIs

This topic includes HTTP method safety semantics and practical API security.

## HTTP method safety
A safe method is intended to retrieve information without requesting a state change on the server.
- GET is safe.
- HEAD is safe.
- OPTIONS is safe.
- POST, PUT, PATCH and DELETE are not safe.

Safe does not mean that a request has no incidental effects (for example, server logging).

## Idempotency
An idempotent method has the same intended server effect when the same request is repeated.
- GET, HEAD, PUT and DELETE are idempotent by definition.
- POST is not generally idempotent.
- PATCH depends on the operation.

## Practical API security checklist
- Use HTTPS.
- Authenticate callers and authorize every protected operation.
- Validate and constrain request input.
- Do not expose passwords, API keys or tokens in URLs.
- Keep secrets in environment variables, not source control.
- Apply rate limits where appropriate.
- Avoid leaking stack traces or sensitive data in errors.
- Configure CORS deliberately; CORS is not authentication.
- Log security-relevant events without logging credentials.
- Keep dependencies updated.

## Important distinction
HTTP safety/idempotency are protocol semantics. Authentication, authorization, validation, rate limiting and secure deployment are additional API security practices.
