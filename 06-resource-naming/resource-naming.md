# 06 - REST Resource Naming

Good resource naming makes an API predictable.

## Guidelines
- Use nouns for resources, not verbs.
- Use plural nouns for collections consistently.
- Use hierarchical paths to express relationships where appropriate.
- Use path segments to identify resources.
- Use query parameters for optional filtering, sorting and pagination.
- Keep URLs readable and consistent.
- Avoid exposing internal database implementation details.

## Examples

| Prefer | Avoid |
|---|---|
| `/books` | `/getAllBooks` |
| `/books/42` | `/getBookById/42` |
| `/books/42/reviews` | `/books/42/getReviews` |
| `/books?author=asha` | `/searchBooksByAuthor/asha` |

## Nested resources
`/authors/7/books` can represent books associated with author 7. Avoid excessively deep nesting; a resource may also have its own top-level URI.

## Query examples
```text
/books?author=asha
/books?sort=title
/books?page=2&limit=10
```
