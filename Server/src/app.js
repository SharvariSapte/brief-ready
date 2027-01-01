import express from "express"
import cors from 'cors';
import authRouter from "./routes/auth.routes.js"
import projectRouter from "./routes/project.routes.js"
const app = express();
app.set('trust proxy', 3);
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.use("/api/auth", authRouter);
app.use("/api/projects", projectRouter);

app.use((err, req, res, next) => {
  const status = err.status
    ?? (["ValidationError", "CastError"].includes(err.name) ? 400 : err.code === 11000 ? 409 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? "Server error" : err.message });
});

export default app;