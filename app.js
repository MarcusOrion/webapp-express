import express from "express";
import cors from "cors";
import gamesRouter from "./routes/gamesRouter.js";
import categoriesRouter from "./routes/categoriesRoute.js";
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";
// Setup
const app = express();
// Definizione della port
const port = process.env.APP_PORT || 3000;
// Middleware di setup
app.use(express.json());
//Middleware CORS
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
// Routes
app.get("/", (req, res) => {
  res.send("Blog homepage");
});
app.use("/videogames", gamesRouter);
app.use("/categories", categoriesRouter);
// Middleware 404
app.use(notFound);
// Middleware 500
app.use(errorHandler);
// Server start
app.listen(port, () =>
  console.log("Server started at http://localhost:" + port),
);
