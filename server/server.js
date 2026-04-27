import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import dns from "node:dns";
import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js'



dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
const port = process.env.PORT || 4001;
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ credentials: true }));


// API ENDPOINTS 
app.use('/api/v1/auth' , authRouter) 
app.use('/api/v1/user' , userRouter)



app.listen(port, () => {
  console.log(`Server running at : http://localhost:${port}`);
});
