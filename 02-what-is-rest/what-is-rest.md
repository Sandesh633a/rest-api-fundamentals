# 02 - What is REST?

REST stands for Representational State Transfer. It is an architectural style for distributed hypermedia systems, introduced by Roy Fielding.

## Core ideas
- Resources are identified by resource identifiers (commonly URIs).
- Clients interact with resources through representations.
- Standardized interface semantics help decouple clients and servers.
- Communication is stateless between requests.

## Resource and representation
A resource is a conceptual item, such as a book. A representation is a transfer format for its state, such as JSON.

Example resource URI:
```text
https://api.example.com/books/42
```

Example JSON representation:
```json
{
  "id": 42,
  "title": "The Pragmatic Programmer",
  "author": "Andrew Hunt and David Thomas"
}
```

REST is not a programming language, data format, protocol or framework. HTTP is a common protocol used to implement REST-style services.
