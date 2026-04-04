import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from 'cors';
import departmentRoutes from "./routes/departmentRoutes.js";
import designationRoutes  from "./routes/designationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import giftDeclarationRoutes  from "./routes/giftDeclarationRoutes.js";

dotenv.config();

const app = express();
//IMPORTANT (for Render cookies)
app.set("trust proxy", 1);
const PORT = process.env.PORT || 8080;

// Connect to MongoDB
await connectDB();

//frontend connection
app.use(cors({
  origin: process.env.FRONTEND_URL ,
  credentials: true
}));

// middleware
app.use(express.json());     // parse JSON body
app.use(cookieParser());     // parse cookies



//All API
app.get("/", (req, res) => {
  res.send("Gift Declaration API is running 🚀");
});
app.use("/api/departments", departmentRoutes);
app.use("/api/designations", designationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/gifts", giftDeclarationRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

