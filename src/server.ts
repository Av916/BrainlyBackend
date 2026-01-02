import express from "express";
import v1Router from "./routers/v1/index.router";
import {
  appErrorHandler,
  genericErrorHandler,
} from "./middlewares/error.middleware";
import { generateCorrelationId } from "./middlewares/correlation.middleware";
import { serverConfig } from "./config/index.config";
import { connectDB } from "./config/db.config";
import logger from "./config/logger.config";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// correlationId middlewares
app.use(generateCorrelationId);

app.get("/", (req, res) => {
  res.send("testing route");
});

// routing here
app.use("/api/v1", v1Router);

// error handler
app.use(appErrorHandler);
app.use(genericErrorHandler);

app.listen(serverConfig.PORT, async () => {
  await connectDB();
  logger.info(`app is listening on http://localhost:${serverConfig.PORT}`);
});
