const {
  errorHandler,
  notFoundHandler,
  logHandler,
  asyncHandler,
  corsHandler,
  initLogger,
  transports,
  streamHandler,
  rateLimitHandler,
} = require("exhandlers");
const express = require("express");

const port = process.env.PORT || 5000;
const hostname = process.env.HOSTNAME || "127.0.0.1";
const origins = process.env.ORIGINS || "http://127.0.0.1:5000";

const server = express();
const logger = initLogger("info", transports);

server.use(express.json());
server.use(corsHandler(origins));
server.use(logHandler("combined", { stream: streamHandler(logger) }));
server.use(rateLimitHandler({ windowMs: 10 * 60 * 1000, limit: 100 }));

server.get(
  "/",
  asyncHandler(async (req, res) => {
    res.status(200).json({
      message: "server online",
      error: null,
      data: null,
    });
  }),
);

server.use(notFoundHandler);
server.use(errorHandler);

const serverInstance = server.listen(port, hostname, () => {
  console.log(`server running @ http://${hostname}:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    serverInstance.close(() => {
      console.log(`${signal} received, shutting down`);
      process.exit(0);
    });
  });
}
