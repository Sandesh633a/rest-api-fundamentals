# 01 - Introduction to REST API

## What is an API?
An Application Programming Interface (API) defines how software components communicate. A web API exposes functionality or data over a network.

## What is a REST API?
A REST API is a web API designed around the principles and constraints of Representational State Transfer (REST). It commonly uses HTTP and representations such as JSON.

## Client-server example
A book application may communicate with a server:
- `GET /api/v1/books` retrieves books.
- `GET /api/v1/books/10` retrieves one book.
- `POST /api/v1/books` creates a book.
- `PATCH /api/v1/books/10` updates part of a book.
- `DELETE /api/v1/books/10` removes a book.

## Request-response flow
1. Client sends an HTTP request to a resource URI.
2. Server authenticates/authorizes and validates the request as required.
3. Server performs the requested operation.
4. Server returns an HTTP status code, headers and possibly a representation.

## REST API vs REST
REST is an architectural style. A REST API is an API designed to conform to REST constraints. The terms should not be treated as synonyms for every JSON-over-HTTP endpoint.
