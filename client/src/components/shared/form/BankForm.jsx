/* eslint-disable react/prop-types */
import { Button } from "@material-tailwind/react";
import InputField from "./InputField";

const BankForm = ({ handleChange, handleSubmit, bankData }) => {
	return (
		<div className="p-4">
			<form onSubmit={handleSubmit}>
				<div className="w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
					<div className="col-span-1">
						<InputField
							label="Bank Name"
							type="text"
							id="bank"
							name="bank"
							value={bankData.bank}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="col-span-1">
						<InputField
							label="Account Title"
							type="text"
							id="accountTitle"
							name="accountTitle"
							value={bankData.accountTitle}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="col-span-1">
						<InputField
							label="Account Number"
							type="text"
							id="accountNumber"
							name="accountNumber"
							value={bankData.accountNumber}
							onChange={handleChange}
							required
						/>
					</div>

					<div className="col-span-1">
						<InputField
							label="Branch Code"
							type="text"
							id="branchCode"
							name="branchCode"
							value={bankData.branchCode}
							onChange={handleChange}
							required
						/>
					</div>
					<div className="col-span-2">
						<InputField
							label="Branch"
							type="text"
							id="branch"
							name="branch"
							value={bankData.branch}
							onChange={handleChange}
							required
						/>
					</div>
					<Button
						type="submit"
						variant="gradient"
						color="green"
						className="col-span-2"
					>
						Submit
					</Button>
				</div>
			</form>
		</div>
	);
};

export default BankForm;

// BankForm.propTypes = {
// 	handleSubmit: PropTypes.func.isRequred,
// 	handleChange: PropTypes.func.isRequred,
// 	bankData: PropTypes.object.isRequred,
// };
