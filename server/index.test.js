
const request = require("supertest");
const app = require("./index");

describe("DocSpace API", () => {
  test("GET / should confirm the API is running", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.text).toBe("DocSpace API is running!");
  });

  test("POST /api/documents should reject a missing title", async () => {
    const response = await request(app)
      .post("/api/documents")
      .send({ content: "Test content" });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Title is required");
  });
});
