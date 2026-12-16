import { describe, it, expect } from "vitest";
import { parseWithSchema, authorCreateSchema } from "../src/utils/validation.js";

describe("Validaciones de autores", () => {
  it("debería aceptar un autor con datos válidos", () => {
    const autor = {
      name: "Margarita",
      email: "marga@gmail.com",
      bio: "Autora de prueba",
    };

    const resultado = parseWithSchema(authorCreateSchema, autor);

    expect(resultado.success).toBe(true);
  });

  it("debería rechazar un email inválido", () => {
  const autor = {
    name: "Margarita",
    email: "correo-invalido",
    bio: "Autora de prueba",
  };

  const resultado = parseWithSchema(authorCreateSchema, autor);

  expect(resultado.success).toBe(false);
});
});