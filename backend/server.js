import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import connectDB from "./config/db.js";
import path from "path";
import morgan from "morgan";

import globalErrorHandler from "./controllers/errorController.js";
import AppError from "./utils/appError.js";

import allowanceRoutes from "./routes/allowanceRoutes.js";
import designationRoutes from "./routes/designationRoutes.js";
import deductionRoutes from "./routes/deductionRoutes.js";
import scaleRoutes from "./routes/scaleRoutes.js";
import sectionRoutes from "./routes/sectionRoutes.js";
import employeeDetailsRoutes from "./routes/employeeDetailsRoutes.js";
import employeeAllowanceRoutes from "./routes/employeeAllowanceRoutes.js";
import employeeDeductionRoutes from "./routes/employeeDeductionRoutes.js";
import userRoutes from "./routes/userRoutes.js";
// import payrollRoutes from "./routes/payrollRoutes.js";
import employeePayrollRoutes from "./routes/employeePayrollRoutes.js";
import employeeBankRoutes from "./routes/employeeBankRoutes.js";

dotenv.config({ path: ".env" });

const PORT = process.env.PORT || 5000;

connectDB();

const app = express();

app.use(cors());

// This is show the api calls in the console
if (process.env.NODE_ENV === "development") {
	app.use(morgan("dev"));
}

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/allowances", allowanceRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/designations", designationRoutes);
app.use("/api/scales", scaleRoutes);
app.use("/api/deductions", deductionRoutes);
app.use("/api/employees", employeeDetailsRoutes);
app.use("/api/employees/bank", employeeBankRoutes);
app.use("/api/employee-allowances", employeeAllowanceRoutes);
app.use("/api/employee-deductions", employeeDeductionRoutes);
app.use("/api/employees-payroll", employeePayrollRoutes);

// Unhandle Routes Handling Middleware
app.all("*", (req, res, next) => {
	// AppError(message, statusCode)
	next(new AppError(`Can't find ${req.originalUrl} on this server.`, 404));
});

// GLOBAL ERROR HANDLING MIDDLEWARE
app.use(globalErrorHandler);

app.listen(
	PORT,
	console.log(`Server is Running on ${process.env.NODE_ENV} mode in ${PORT} `)
);
