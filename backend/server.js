import express, { application } from 'express';
import dotenv from "dotenv";
import { connectDB } from './config/DB.js';
import productRoutes from "./routes/product.route.js";

dotenv.config();



const app =  express();
const PORT = process.env.PORT;

app.use(express.json()); //allow us to paccept JSON data in the req.body


app.use("/api/products", productRoutes);

app.listen(5000, () => {
    connectDB();
    console.log("server started at http://localhost:"+PORT);
});
