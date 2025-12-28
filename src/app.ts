import express from "express";
import routes from "./routes/shorten.route";

const app = express();

app.use(express.json());
app.use("/shorten", routes);

export default app;
