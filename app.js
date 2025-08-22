import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import ProductRouter from "./routes/product.router.js"
dotenv.config();
const app = express();


app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use("/product",ProductRouter);

mongoose.connect(process.env.MONGODB_URL).then(result => {
    console.log("database connected!!");
    app.listen(process.env.PORT, () => {
        console.log("server started at 3000 port !");
    });
}).catch(err=>{
    console.log(err);
    console.log("database is not connected!!");
})

