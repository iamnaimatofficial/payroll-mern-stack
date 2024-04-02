import EmployeeDetails from "../models/employeeDetailsModel.js";
import Employee from "../models/EmployeePayrollModel.js";
import catchAsync from "../utils/catchAsync.js";
import {
	createOne,
	deleteOne,
	getAll,
	getOne,
	updateOne,
} from "./handleFactory.js";

// @desc   Create Employee
// @route  POST /employee
// @access Private/Admin

let employee;
export const createEmployee = createOne(EmployeeDetails);
// export const createEmployee = asyncHandler(async (req, res) => {
// 	const {
// 		name,
// 		fatherName,
// 		employeeType,
// 		departmentId,
// 		designationId,
// 		basicPay,
// 		phoneNumber,
// 		whatsApp,
// 		email,
// 		cnic,
// 		dob,
// 		status,
// 		gender,
// 		scaleId,
// 		entryDate,
// 		NTN,
// 		permanentAddress,
// 		postingCity,
// 	} = req.body;

// 	const employeeExisits = await EmployeeDetails.findOne({ cnic });

// 	if (employeeExisits) {
// 		res.status(400);
// 		throw new Error("This Employee aleardy register");
// 	}

// 	try {
// 		employee = await EmployeeDetails.create({
// 			name,
// 			fatherName,
// 			personnelNumber: generatePersonnelNumber(),
// 			employeeType,
// 			departmentId,
// 			designationId,
// 			basicPay,
// 			phoneNumber,
// 			whatsApp,
// 			email,
// 			status,
// 			cnic,
// 			dob,
// 			gender,
// 			scaleId,
// 			entryDate,
// 			NTN,
// 			permanentAddress,
// 			postingCity,
// 		});

// 		if (employee) {
// 			res.status(201).json({
// 				_id: employee._id,
// 				name: employee.name,
// 				fatherName: employee.fatherName,
// 				employeeType: employee.employeeType,
// 				personnelNumber: employee.personnelNumber,
// 				departmentId: employee.departmentId,
// 				designationId: employee.designationId,
// 				basicPay: employee.basicPay,
// 				phoneNumber: employee.phoneNumber,
// 				whatsApp: employee.whatsApp,
// 				email: employee.email,
// 				status: employee.status,
// 				cnic: employee.cnic,
// 				dob: employee.dob,
// 				gender: employee.gender,
// 				scaleId: employee.scaleId,
// 				entryDate: employee.entryDate,
// 				NTN: employee.NTN,
// 				permanentAddress: employee.permanentAddress,
// 				postingCity: employee.postingCity,
// 			});
// 		} else {
// 			res.status(404);
// 			throw new Error("Employee not found!");
// 		}
// 	} catch (error) {
// 		console.log(error);
// 		res.status(500).json({ message: "Server error" });
// 	}
// });

// @desc   Get all employees
// @route  GET /employees
// @access Private/Admin

export const getAllEmployeesData = catchAsync(async (req, res, next) => {
	const data = await Employee.find();

	res.status(200).send({
		status: "success",
		doc: data,
	});
});

export const getEmployees = getAll(EmployeeDetails, {
	path: "bankDetails",
});

// @desc   Delete the Employees by id
// @route  DELETE /employees/:id
// @access Private/Admin
export const deleteEmployees = deleteOne(EmployeeDetails);

// @desc   GET the employee by id
// @route  GET /employees/:id
// @access Private/Admin
export const getEmployeeById = getOne(EmployeeDetails, { path: "bankDetails" });

// // @desc   Update employee only Admin
// // @route  PUT /employees/:id
// // @access Private
export const updateEmployee = updateOne(EmployeeDetails);
// export const updateEmployee = asyncHandler(async (req, res) => {
// 	const employee = await EmployeeDetails.findById(req.params.id);
// 	console.log("employyee id: ", req.params.id);
// 	const {
// 		name,
// 		fatherName,
// 		employeeType,
// 		departmentId,
// 		designationId,
// 		basicPay,
// 		phoneNumber,
// 		whatsApp,
// 		email,
// 		cnic,
// 		dob,
// 		status,
// 		gender,
// 		scaleId,
// 		entryDate,
// 		NTN,
// 		permanentAddress,
// 		postingCity,
// 	} = req.body;

// 	if (employee) {
// 		employee.name = name || employee.name;
// 		employee.fatherName = fatherName || employee.fatherName;
// 		employee.employeeType = employeeType || employee.employeeType;
// 		employee.departmentId = departmentId || employee.departmentId;
// 		employee.designationId = designationId || employee.designationId;
// 		employee.basicPay = basicPay || employee.basicPay;
// 		employee.phoneNumber = phoneNumber || employee.phoneNumber;
// 		employee.whatsApp = whatsApp || employee.whatsApp;
// 		employee.email = email || employee.email;
// 		employee.status = status || employee.status;
// 		employee.cnic = cnic || employee.cnic;
// 		employee.dob = dob || employee.dob;
// 		employee.gender = gender || employee.gender;
// 		employee.scaleId = scaleId || employee.scaleId;
// 		employee.entryDate = entryDate || employee.entryDate;
// 		employee.NTN = NTN || employee.NTN;
// 		employee.permanentAddress = permanentAddress || employee.permanentAddress;
// 		employee.postingCity = postingCity || employee.postingCity;

// 		const updatedEmployee = await employee.save();

// 		res.json(updatedEmployee);
// 	} else {
// 		res.status(404);
// 		throw new Error("employee not found");
// 	}
// });
