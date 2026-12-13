import express from "express"
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import authRouter from "./routes/auth.js";
import authorsRouter from "./routes/authors.routes.js" 
import postsRouter from "./routes/posts.routes.js" 

import authMiddleware from "./middlewares/authMiddleware.js";
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";

const app = express ()
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
});


app.use(helmet ());
app.use (
app.cors({
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}),
);
app.use(express.json({ limit: "100kb" }));
app.use(apiLimiter);
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  next();
});

app.get("/health",(req, res, next) => {
    res.json({status:"ok", timestamp:new Date().toISOString() }) 
})

app.use("/auth/login", authLimiter);
app.use("/auth", authRouter);

app.use("/authors", authMiddleware, authorsRouter);
app.use("/posts", authMiddleware, postsRouter);


app.use(notFound);
app.use(errorHandler);

export default app