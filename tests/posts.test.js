import "dotenv/config";
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("Posts API", () => {
  it("debería obtener todos los posts", async () => {
    const response = await request(app).get("/posts");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });


it("debería obtener un post por ID", async () => {
  const response = await request(app).get("/posts/1");

  expect(response.status).toBe(200);
  expect(response.body).toHaveProperty("id", 1);
});

it("debería obtener los posts de un autor", async () => {
  const response = await request(app).get("/posts/author/35");

  expect(response.status).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
});

it("debería crear un post", async () => {
  const nuevoPost = {
    title: "Post de prueba",
    content: "Contenido creado mediante Vitest",
    author_id: 35,
    published: false,
  };

  const response = await request(app)
    .post("/posts")
    .send(nuevoPost);

  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty("id");
  expect(response.body.title).toBe(nuevoPost.title);
});

it("debería actualizar un post", async () => {
  const response = await request(app)
    .put("/posts/1")
    .send({
      title: "Post actualizado mediante Vitest",
    });

  expect(response.status).toBe(200);
  expect(response.body.title).toBe("Post actualizado mediante Vitest");
});

});