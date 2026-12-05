import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import expenseRouter from "./routes/expense.routes.js"; 
import budgetRouter from "./routes/budget.routes.js";
import userRouter from "./routes/user.routes.js";
import testRouter from "./routes/test.routes.js";
import morgan from "morgan";
import config from "./config/config.js";
  

const app = express();



app.use(cookieParser());
app.use(express.json());
app.use(morgan("dev"));


// Frontend Connection
app.use(cors({
  origin: config.FRONTEND_URL,
  credentials: true
}))

// Middleware
app.use("/api/auth", authRouter);
app.use("/api/subscriptions", subscriptionRouter);
app.use("/api/expenses", expenseRouter);
app.use("/api/budgets", budgetRouter);
app.use("/api/test", testRouter);
app.use("/api/users", userRouter);


//Default route
app.get("/", (req, res) => {
  res.send("Welcome to the Subscription and Expense Tracker API");
});


export default app;