const swaggerJsdoc = require("swagger-jsdoc");
module.exports = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: { title: "Task Manager API", version: "1.0.0", description: "REST API by Oscar J. Villa García", contact: { name: "Oscar J. Villa García", email: "ojviga@gmail.com" } },
    components: { securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } } },
  },
  apis: ["./src/routes/*.js"],
});
