import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import errorHandling from "./middleware/errorHandling.js";
import { createUser } from "./controllers/userController.js";
import createUserTable from "./data/createUserTable.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

//MIDDLEWARE
app.use(cors());
app.use(express.json());

//ROUTES
app.use("/api", userRoutes);


//ERROR HANDLING MIDDLEWARE
app.use(errorHandling)

//Createtable before starting the server
createUserTable();

//TEST DB CONNECTION
app.get("/db-test", async (req, res) => {
    console.log("Start ...");
    const result = await pool.query("SELECT current_database()");
    console.log("end..");
    res.send(`The database name is : ${result.rows[0].current_database}`);
});

//SERVER RUNNING
app.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
})
