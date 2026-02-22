const request = require("supertest");
const app = require("../app");

describe("Smoke tests", () => {
  it("GET /login works", async () => {
    const res = await request(app).get("/login");
    expect(res.statusCode).toBe(200);
  });

  it("GET /signup works", async () => {
    const res = await request(app).get("/signup");
    expect(res.statusCode).toBe(200);
  });
});sc query MongoDB