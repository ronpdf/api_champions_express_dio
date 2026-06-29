import express from "express";
import createApp from "./app";

const app = createApp();
const port = process.env.PORT;



app.listen(port, ()=> {
    console.log(`🔥 server rodando na porta http://localhost:${port}`);
});

