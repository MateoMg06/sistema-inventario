import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import productos from "./routes/productos";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/productos", productos);

// Manejo centralizado de errores
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`API en http://localhost:${port}`));
