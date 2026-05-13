import express from "express";
import cors from "cors";
import salaryRoutes from "./routes/salaries.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/salaries", salaryRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});