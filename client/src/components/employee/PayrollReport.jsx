/* eslint-disable react/prop-types */
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";
// import { PropTypes, arrayOf } from "prop-types";

// Create styles
const styles = StyleSheet.create({
	page: {
		flexDirection: "column",
		backgroundColor: "#ffff",
		padding: 20,
	},
	section: {
		marginBottom: 20,
		padding: 10,
		flexGrow: 1,
	},
	table: {
		display: "table",
		width: "100%",
		borderStyle: "solid",
		borderWidth: 1,
		borderColor: "#000",
		marginBottom: 10,
	},
	tableRow: {
		flexDirection: "row",
	},
	tableColHeader: {
		width: "25%",
		borderStyle: "solid",
		borderWidth: 1,
		borderColor: "#000",
		borderLeftWidth: 0,
		borderTopWidth: 0,
		backgroundColor: "#000",
		color: "#fff",
		padding: 5,
	},
	tableCol: {
		width: "25%",
		borderStyle: "solid",
		borderWidth: 1,
		borderColor: "#000",
		borderLeftWidth: 0,
		borderTopWidth: 0,
		padding: 5,
	},
	tableCellHeader: {
		margin: 5,
		fontSize: 10,
		fontWeight: "bold",
	},
	tableCell: {
		margin: 5,
		fontSize: 10,
	},
	header: {
		fontSize: 14,
		textAlign: "center",
		margin: 6,
		fontWeight: "bold",
	},
	subHeader: {
		fontSize: 12,
		margin: 10,
		fontWeight: "bold",
	},
	totalsRow: {
		flexDirection: "row",
		borderTopWidth: 1,
		borderColor: "#000",
		backgroundColor: "#f0f0f0",
	},
	totalsCol: {
		width: "50%",
		padding: 5,
	},
	contianer: {
		marginBottom: 10,
		padding: 10,
	},
	footer: {
		position: "absolute",
		bottom: 30,
		left: 0,
		right: 0,
		textAlign: "center",
		fontSize: 12,
		color: "grey",
	},
});

// Create Document Component
const PayrollReport = ({
	employees,
	employeeAllowances,
	employeeDeductions,
}) => {
	console.log(employees);

	if (
		!employees.length ||
		!employeeAllowances.length ||
		!employeeDeductions.length
	) {
		return null;
	}

	return (
		<Document>
			{employees?.map((employee, empIndex) => {
				const EmployeeAllowance = employeeAllowances.find(
					(item) => item.employeeId === employee._id
				);
				const EmployeeDeduction = employeeDeductions.find(
					(item) => item.employeeId === employee._id
				);

				const grossPay =
					employee.basicPay +
					(EmployeeAllowance?.totalAllowances || 0) -
					(EmployeeDeduction?.totalDeductions || 0);

				return (
					EmployeeAllowance &&
					EmployeeDeduction && (
						<Page
							size="A4"
							style={styles.page}
							orientation="landscape"
							key={empIndex}
						>
							<View style={styles.section}>
								<View style={styles.contianer}>
									<Text style={styles.header}>{employee.name}</Text>
									<Text style={styles.header}>{employee.designation.name}</Text>
									<Text style={styles.header}>{employee.scale.name}</Text>
								</View>
								<View style={styles.table}>
									{/* Table Header */}
									<View style={styles.tableRow}>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>Allowances</Text>
										</View>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>Amount</Text>
										</View>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>Deductions</Text>
										</View>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>Amount</Text>
										</View>
									</View>

									{/* Table Content */}
									{EmployeeAllowance.allowances.map((allowance, index) => (
										<View style={styles.tableRow} key={allowance._id}>
											<View style={styles.tableCol}>
												<Text style={styles.tableCell}>
													{allowance.allowance.name}
												</Text>
											</View>
											<View style={styles.tableCol}>
												<Text style={styles.tableCell}>{allowance.amount}</Text>
											</View>
											{index < EmployeeDeduction.deductions.length ? (
												<>
													<View style={styles.tableCol}>
														<Text style={styles.tableCell}>
															{
																EmployeeDeduction.deductions[index].deduction
																	.name
															}
														</Text>
													</View>
													<View style={styles.tableCol}>
														<Text style={styles.tableCell}>
															{EmployeeDeduction.deductions[index].amount}
														</Text>
													</View>
												</>
											) : (
												<>
													<View style={styles.tableCol}>
														<Text style={styles.tableCell}></Text>
													</View>
													<View style={styles.tableCol}>
														<Text style={styles.tableCell}></Text>
													</View>
												</>
											)}
										</View>
									))}
								</View>

								<View style={styles.table}>
									{/* Totals */}
									<View style={styles.tableRow}>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>Basic Pay</Text>
										</View>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>
												Total Allowances
											</Text>
										</View>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>
												Total Deductions
											</Text>
										</View>
										<View style={styles.tableColHeader}>
											<Text style={styles.tableCellHeader}>Gross Pay</Text>
										</View>
									</View>

									{/* Pay Row */}
									<View style={styles.tableRow}>
										<View style={styles.tableCol}>
											<Text style={styles.tableCell}>{employee.basicPay}</Text>
										</View>
										<View style={styles.tableCol}>
											<Text style={styles.tableCell}>
												{EmployeeAllowance.totalAllowances}
											</Text>
										</View>
										<View style={styles.tableCol}>
											<Text style={styles.tableCell}>
												{EmployeeDeduction.totalDeductions}
											</Text>
										</View>
										<View style={styles.tableCol}>
											<Text style={styles.tableCell}>{grossPay}</Text>
										</View>
									</View>
								</View>
							</View>
							<Footer pageNumber={empIndex + 1} />
						</Page>
					)
				);
			})}
		</Document>
	);
};

// Footer component to display page numbers
// eslint-disable-next-line react/prop-types
const Footer = ({ pageNumber }) => (
	<Text style={styles.footer}>{pageNumber}</Text>
);

// PayrollReport.propTypes = {
// 	employees: arrayOf(PropTypes.object).isRequired,
// 	// employeeAllowances: arrayOf(PropTypes.object).isRequired,
// 	// employeeDeductions: arrayOf(PropTypes.object).isRequired,
// };

export default PayrollReport;
