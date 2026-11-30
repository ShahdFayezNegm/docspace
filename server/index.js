
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, "documents.json");

app.use(cors());
app.use(express.json());

function readDocuments() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
  }

  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveDocuments(documents) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(documents, null, 2));
}

app.get("/", (req, res) => {
  res.send("DocSpace API is running!");
});

app.get("/api/documents", (req, res) => {
  res.json(readDocuments());
});

app.post("/api/documents", (req, res) => {
  const { title, content } = req.body;

  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "Title is required" });
  }

  const documents = readDocuments();

  const document = {
    id: require("crypto").randomUUID(),
    title,
    content: typeof content === "string" ? content : "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  documents.push(document);
  saveDocuments(documents);

  res.status(201).json(document);
});

app.put("/api/documents/:id", (req, res) => {
  const documents = readDocuments();
  const index = documents.findIndex(d => d.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: "Document not found" });
  }

  documents[index] = {
    ...documents[index],
    ...req.body,
    id: documents[index].id,
    updatedAt: new Date().toISOString()
  };

  saveDocuments(documents);
  res.json(documents[index]);
});

app.delete("/api/documents/:id", (req, res) => {
  const documents = readDocuments();
  const updated = documents.filter(d => d.id !== req.params.id);

  if (updated.length === documents.length) {
    return res.status(404).json({ error: "Document not found" });
  }

  saveDocuments(updated);
  res.json({ success: true });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`DocSpace API running at http://localhost:${PORT}`);
  });
}

module.exports = app;