import express from "express";
import bodyParser from "body-parser";
import apiRouter from "./routes/index.js";
const app=express();
app.use(bodyParser.json());
app.use('/api',apiRouter);
app.listen(process.env.Port,()=>{
    console.log(`Server listing on Port ${process.env.Port}`);
});