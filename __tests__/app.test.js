const request = require("supertest");
const app = require("../index");

describe("Posts CRUD App", () => {
  it("should render posts index page", async () => {
    const res = await request(app).get("/posts");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("I LOVE MY BACHHA");
  });

  it("should render new post form", async () => {
    const res = await request(app).get("/posts/new");
    expect(res.statusCode).toBe(200);
  });

  it("should create a new post", async () => {
    const res = await request(app)
      .post("/posts")
      .send("username=Tester&content=Hello World");
    expect(res.statusCode).toBe(302); // redirect
  });

  it("should show a specific post", async () => {
    const res = await request(app).get("/posts/1a");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("I LOVE MY BACHHA");
  });

  it("should render edit form for a post", async () => {
    const res = await request(app).get("/posts/1a/edit");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("I LOVE MY BACHHA");
  });

  it("should update a post", async () => {
    const res = await request(app)
      .patch("/posts/1a")
      .send("content=Updated Content");
    expect(res.statusCode).toBe(302);
  });

  it("should delete a post", async () => {
    const res = await request(app).delete("/posts/2a");
    expect(res.statusCode).toBe(302);
  });

  it("should return 404 for non-existing post", async () => {
    const res = await request(app).get("/posts/999");
    expect(res.statusCode).toBe(404);
  });
});
