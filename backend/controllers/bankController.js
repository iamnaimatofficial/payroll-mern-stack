import EmployeeBankDetails from "../models/employeeBankDetailsModel.js";
import { createOne, getOne, updateOne } from "./handleFactory.js";
import EmployeeBasicDetails from "../models/employeeDetailsModel.js";
import catchAsync from "./../utils/catchAsync.js";

// @desc   Create Employee bank details
// @route  POST /api/employees/bank-details
// @access Private/Admin
// export const createBankDetails = createOne(EmployeeBankDetails);
export const createBankDetails = catchAsync(async (req, res) => {
	const { bankData, email } = req.body;

	const { accountTitle, bank, accountNumber, branch, branchCode } = bankData;
	console.log(req.body);

	const employee = await EmployeeBasicDetails.findOne({ email });
	console.log(employee);

	if (employee) {
		const bankDetails = await EmployeeBankDetails.create({
			employeeId: employee._id,
			accountTitle,
			bank,
			accountNumber,
			branch,
			branchCode,
		});

		res.status(201).json({
			status: "success",
			doc: bankDetails,
		});
	}

	// const bankDetailsExisit = await EmployeeBankDetails.findOne({
	// 	accountNumber,
	// });

	// if (bankDetailsExisit) {
	// 	res.status(400);
	// 	throw new Error("This account number aleardy register");
	// }

	// try {
	// 	const employeeExisit = await EmployeeBasicDetails.findOne({
	// 		email: employeeEmail,
	// 	});

	// 	if (!employeeExisit) {
	// 		res.status(404);
	// 		throw new Error("employee are not register");
	// 	}

	// 	const bankDetails = await EmployeeBankDetails.create({
	// 		employeeId: employeeExisit._id,
	// 		accountTitle,
	// 		bank,
	// 		accountNumber,
	// 		branch,
	// 		branchCode,
	// 	});

	// 	res.status(201).json(bankDetails);
	// } catch (error) {
	// 	console.error(error);
	// 	res.status(500).json({ message: "Server error" });
	// }
});

// @desc   GET the employee bank details by id
// @route  GET /employees/bank-details/:id
// @access Private/Admin
// export const getBankDetailById = getOne(EmployeeBankDetails);
export const getBankDetailById = catchAsync(async (req, res) => {
	// const employeeId = req.parmas;
	console.log(req.params.id);
	const bankDetails = await EmployeeBankDetails.findOne({
		employeeId: req.params.id,
	});

	if (bankDetails) {
		res.status(200).json({
			status: "success",
			document: bankDetails,
		});
	} else
		res.status(404).json({
			status: "fail",
			doc: null,
		});
});

// @desc   Update Bank Details
// @route  PUT /banks-details/:id
// @access Private
export const updateBankDetails = updateOne(EmployeeBankDetails);

// export const updateBankDetails = asyncHandler(async (req, res) => {
// 	const { accountTitle, bank, accountNumber, branch, branchCode } = req.body;
// 	const bankDetails = await EmployeeBankDetails.findById(req.params.id);

// 	console.log("bank Details: ", bankDetails);

// 	if (bankDetails) {
// 		bankDetails.bank = bank || bankDetails.bank;
// 		bankDetails.accountTitle = accountTitle || bankDetails.accountTitle;
// 		bankDetails.accountNumber = accountNumber || bankDetails.accountNumber;
// 		bankDetails.branch = branch || bankDetails.bankDetails;
// 		bankDetails.branchCode = branchCode || bankDetails.branchCode;

// 		const updatedBank = await bankDetails.save();

// 		console.log("updated bank: ", updatedBank);
// 		res.json(updatedBank);
// 	} else {
// 		res.status(404);
// 		throw new Error("Bank details not found");
// 	}
// });
