import EmployeeBankDetails from "../models/employeeBankDetailsModel.js";
import { createOne, getOne, updateOne } from "./handleFactory.js";
import EmployeeBasicDetails from "../models/employeeDetailsModel.js";
import catchAsync from "./../utils/catchAsync.js";

// @desc   Create Employee bank details
// @route  POST /api/employees/bank-details
// @access Private/Admin
// export const createBankDetails = createOne(EmployeeBankDetails);
export const createBankDetails = createOne(EmployeeBankDetails);
// @desc   GET the employee bank details by id
// @route  GET /employees/bank-details/:id
// @access Private/Admin
// export const getBankDetailById = getOne(EmployeeBankDetails);
export const getBankDetailById = catchAsync(async (req, res) => {
	const bankDetails = await EmployeeBankDetails.findOne({
		employeeId: req.params.id,
	});

	console.log(bankDetails);

	if (bankDetails) {
		res.status(200).json({
			status: "success",
			doc: bankDetails,
		});
	}

	res.send(404).json({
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
