import express from "express";
import dotenv from "dotenv";
import { bootstrap } from "./src/app.controller.js";

dotenv.config({path: "./src/config/.env"});
const app = express();

const PORT = process.env.PORT;
bootstrap(app, express);


app.listen(PORT, ()=>{
    console.log(`Server is Running on port ${PORT}`);
});


