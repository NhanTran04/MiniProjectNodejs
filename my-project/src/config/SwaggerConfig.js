import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import path from "path";              // ✅ THÊM DÒNG NÀY
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "My Project API Documentation",
            version: "1.0.0",
            description: "API documentation for backend system",
        },
        servers: [
            {
                url: process.env.SERVER_URL || "http://localhost:5000",
                description: "Server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },

    },
    apis: [`${__dirname}/../routes/*.js`],
};


export const swaggerSpec = swaggerJSDoc(options);

export const swaggerDocs = (app) => {
    app.use(
        "/api-docs",
        swaggerUi.serve,
        swaggerUi.setup(swaggerSpec, {
            explorer: true,
            swaggerOptions: {
                persistAuthorization: true,
                deepLinking: true,
            },
        })
    );
    console.log("✅ Swagger Docs available at http://localhost:5000/api-docs");
};
