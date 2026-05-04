import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({path: "./src/config/.env"});

const host = process.env.HOST;
const port = process.env.DB_PORT;
const user = process.env.DB_USER;
const password= process.env.DB_PASSWORD;
const database = process.env.DB_NAME;

export const sequelize = new Sequelize(database, user, password,{
    dialect: "mysql",
    port: port,
    host: host
});

export const connectDB = async ()=>{
    try {
        await sequelize.authenticate();
        console.log("Connected to Database Successfully!");
    } catch (error) {
        console.log("Unable to connect to Database", error);
    }
};

export const syncDB = async ()=>{
    try {
        await sequelize.sync({
            alter: false
        });
        console.log("Synchronized to Database Successfully!");
    } catch (error) {
        console.log("Unable to Synchronized with Database", error);
    }
};
