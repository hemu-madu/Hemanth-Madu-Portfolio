import express from "express";
import { createServer } from "http";
import { setupVite, serveStatic, log } from "./vite.js";

const app = express();
const server = createServer(app);

(async () => {
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
  });

  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT) || 5000;
  server.listen({ port, host: "0.0.0.0" }, () => {
    log(`Server is running at http://localhost:${port}`);
  });
})();
