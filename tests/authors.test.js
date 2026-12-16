import "dotenv/config";
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("Authors API", () => {
  it("debería obtener todos los autores", async () => {
    const response = await request(app).get("/authors");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
it("debería obtener un autor por ID", async () => {
  const response = await request(app).get("/authors/35");

  expect(response.status).toBe(200);
  expect(response.body).toHaveProperty("id", 35);
});

it("debería crear un autor", async () => {
  const nuevoAutor = {
    name: "Autor de prueba",
    email: `prueba-${Date.now()}@test.com`,
    bio: "Autor creado mediante Vitest",
  };

  const response = await request(app)
    .post("/authors")
    .send(nuevoAutor);

  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty("id");
  expect(response.body.name).toBe(nuevoAutor.name);
});

it("debería devolver 404 si el autor no existe", async () => {
  const response = await request(app).get("/authors/999999");

  expect(response.status).toBe(404);
});