import express from "express";
const app=express();
app.get('/ping',(req,res)=>{
    res.send('hello');
})
app.listen(process.env.Port,()=>{
    console.log(`Server listing on Port ${process.env.Port}`);
});