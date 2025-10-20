import express, { application } from 'express';
import dotenv from "dotenv";
import { connectDB } from './config/DB.js';
import productRoutes from "./routes/product.route.js";
import path from "path"
dotenv.config();



const app =  express();
const PORT = process.env.PORT;

const _dirname = path.resolve();

app.use(express.json()); //allow us to paccept JSON data in the req.body


app.use("/api/products", productRoutes);
/*this for running on the both the backend and frontend in one terminal i should learn more for this*/
if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(_dirname, "/frontend/dist")));

    app.get("*",(req,res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
    })
}
app.listen(5000, () => {
    connectDB();
    console.log("server started at http://localhost:"+PORT);
});
