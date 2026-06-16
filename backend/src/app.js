import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import parqueoRoutes from "./routes/parqueo.routes.js"
dotenv.config();

const NAME=process.env.SERVER_NAME;
const VERSION=process.env.SERVER_VERSION;
const DESCRIPTION=process.env.SERVER_DESCRIPTION;
const PORT=process.env.SERVER_PORT || 4000;
const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res)=>{
    res.json({name:NAME,version:VERSION,descripcion:DESCRIPTION,puerto:PORT});
});
app.use("/api/parqueo",parqueoRoutes);

app.listen(PORT,()=>{
    console.log(`Nombre: ${NAME} Version: ${VERSION} - ${DESCRIPTION} Servidor ejecutandose en puerto: ${PORT}`);
});
export default app;