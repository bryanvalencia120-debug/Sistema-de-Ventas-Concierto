const request = require("supertest");

const app = require("../src/app");

describe("Pruebas automáticas del Login", () => {

    test("Debe permitir el ingreso con datos correctos", async () => {

        const respuesta = await request(app)
            .post("/api/login")
            .send({
                usuario: "Operario",
                contrasena: "Caliventas"
            });

        expect(respuesta.statusCode).toBe(200);
        expect(respuesta.body.success).toBe(true);

    });

    test("Debe rechazar el ingreso con datos incorrectos", async () => {

        const respuesta = await request(app)
            .post("/api/login")
            .send({
                usuario: "UsuarioIncorrecto",
                contrasena: "12345"
            });

        expect(respuesta.statusCode).toBe(401);
        expect(respuesta.body.success).toBe(false);

    });

});