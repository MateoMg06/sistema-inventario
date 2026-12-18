import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

// Pool de conexiones compartido por toda la aplicación
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
