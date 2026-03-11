import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "TripNest API",
      version: "1.0.0",
      description: "TripNest Hotel Booking API",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
  },
  apis: ["./src/routes/*.ts", "./src/controller/*.ts"], 
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;