const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "books.json");

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

function readBooks() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeBooks(books) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2), "utf8");
}

function validateBook(body, partial = false) {
  const errors = [];
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return ["Request body must be a JSON object"];
  }

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      errors.push("title must be a non-empty string");
    }
  }
  if (!partial || body.author !== undefined) {
    if (typeof body.author !== "string" || !body.author.trim()) {
      errors.push("author must be a non-empty string");
    }
  }
  if (body.year !== undefined &&
      (!Number.isInteger(body.year) || body.year < 0)) {
    errors.push("year must be a non-negative integer");
  }
  return errors;
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

app.get("/", (req, res) => {
  res.json({
    message: "REST API Fundamentals - Books API",
    version: "v1",
    endpoints: [
      "GET /api/v1/books",
      "GET /api/v1/books/:id",
      "POST /api/v1/books",
      "PUT /api/v1/books/:id",
      "PATCH /api/v1/books/:id",
      "DELETE /api/v1/books/:id"
    ]
  });
});

// Collection endpoint: supports simple filtering and pagination.
app.get("/api/v1/books", (req, res) => {
  let books = readBooks();
  const author = String(req.query.author || "").toLowerCase();
  const search = String(req.query.search || "").toLowerCase();

  if (author) {
    books = books.filter(book => book.author.toLowerCase().includes(author));
  }
  if (search) {
    books = books.filter(book =>
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search)
    );
  }

  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  if (!Number.isInteger(page) || page < 1 ||
      !Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({
      error: { code: "INVALID_PAGINATION", message: "page must be >= 1 and limit must be between 1 and 100" }
    });
  }

  const total = books.length;
  const start = (page - 1) * limit;
  res.json({
    data: books.slice(start, start + limit),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
  });
});

// Item endpoint.
app.get("/api/v1/books/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: { code: "INVALID_ID", message: "ID must be a positive integer" } });

  const book = readBooks().find(item => item.id === id);
  if (!book) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Book not found" } });
  res.json(book);
});

// Create resource.
app.post("/api/v1/books", (req, res) => {
  const errors = validateBook(req.body);
  if (errors.length) return res.status(400).json({ error: { code: "VALIDATION_ERROR", details: errors } });

  const books = readBooks();
  const id = books.reduce((max, book) => Math.max(max, book.id), 0) + 1;
  const book = {
    id,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    ...(req.body.year !== undefined ? { year: req.body.year } : {})
  };

  books.push(book);
  writeBooks(books);
  res.location(`/api/v1/books/${id}`).status(201).json(book);
});

// Replace resource representation.
app.put("/api/v1/books/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: { code: "INVALID_ID", message: "ID must be a positive integer" } });

  const errors = validateBook(req.body);
  if (errors.length) return res.status(400).json({ error: { code: "VALIDATION_ERROR", details: errors } });

  const books = readBooks();
  const index = books.findIndex(book => book.id === id);
  if (index === -1) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Book not found" } });

  const updated = {
    id,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    ...(req.body.year !== undefined ? { year: req.body.year } : {})
  };
  books[index] = updated;
  writeBooks(books);
  res.json(updated);
});

// Partially update resource.
app.patch("/api/v1/books/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: { code: "INVALID_ID", message: "ID must be a positive integer" } });

  const errors = validateBook(req.body, true);
  if (errors.length) return res.status(400).json({ error: { code: "VALIDATION_ERROR", details: errors } });

  const books = readBooks();
  const index = books.findIndex(book => book.id === id);
  if (index === -1) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Book not found" } });

  const updated = {
    ...books[index],
    ...req.body,
    title: req.body.title !== undefined ? req.body.title.trim() : books[index].title,
    author: req.body.author !== undefined ? req.body.author.trim() : books[index].author,
    id
  };
  books[index] = updated;
  writeBooks(books);
  res.json(updated);
});

// Delete resource.
app.delete("/api/v1/books/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: { code: "INVALID_ID", message: "ID must be a positive integer" } });

  const books = readBooks();
  const filtered = books.filter(book => book.id !== id);
  if (filtered.length === books.length) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "Book not found" } });
  }

  writeBooks(filtered);
  res.status(204).end();
});

// Handle malformed JSON bodies.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: { code: "INVALID_JSON", message: "Request body contains invalid JSON" } });
  }
  console.error(err.message);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
});

app.listen(PORT, () => {
  console.log(`Books REST API running at http://localhost:${PORT}`);
});
