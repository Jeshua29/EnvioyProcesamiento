import express from "express";
const app = express();
const PORT=4000;

app.get("/", (req, res)=>{
    res.send("<h1>Proyecto corriendo</h1>");
});
app.listen(PORT,()=>{
    console.log(`Servidor ejecutandose en puerto: ${PORT}`);
});
export default app;