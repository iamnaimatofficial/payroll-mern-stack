/* eslint-disable react/prop-types */
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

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
	employees = [],
	employeeAllowances = [],
	employeeDeductions = [],
}) => {
	console.log(employees);
	console.log(employeeAllowances);

	if (employees || employeeAllowances || employeeDeductions) {
		return null;
	}

	return (
		<Document>
			{employees?.map((employee, empIndex) => {
				const EmployeeAllowance = employeeAllowances?.find(
					(employeeAllowance) => employeeAllowance.employeeId === employee._id
				);
				// const EmployeeDeduction = employeeDeductions?.find(
				// 	(employeeDeduction) => employeeDeduction.employeeId === employee._id
				// );

				console.log("allowance: ", EmployeeAllowance);

				const grossPay =
					employee.basicPay + (EmployeeAllowance?.totalAllowances || 0);
				// (EmployeeDeduction?.totalDeductions || 0);

				return (
					<Page
						size="A4"
						style={styles.page}
						orientation="landscape"
						key={empIndex}
					>
						<View style={styles.section}>
							<View style={styles.contianer}>
								<Text style={styles.header}>{employee.name}</Text>
								<Text style={styles.header}>{employee.designation}</Text>
								<Text style={styles.header}>BPS-{employee.bps}</Text>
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
							</View>

							<View style={styles.table}>
								{/* Totals */}
								<View style={styles.tableRow}>
									<View style={styles.tableColHeader}>
										<Text style={styles.tableCellHeader}>Basic Pay</Text>
									</View>
									<View style={styles.tableColHeader}>
										<Text style={styles.tableCellHeader}>Total Allowances</Text>
									</View>
									<View style={styles.tableColHeader}>
										<Text style={styles.tableCellHeader}>Total Deductions</Text>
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
											{EmployeeAllowance?.totalAllowances || 0}
										</Text>
									</View>
									<View style={styles.tableCol}>
										<Text style={styles.tableCell}>
											{/* {EmployeeDeduction?.totalDeductions || 0} */}0
										</Text>
									</View>
									<View style={styles.tableCol}>
										<Text style={styles.tableCell}>{grossPay}</Text>
									</View>
								</View>
							</View>
						</View>
						<Footer pageNumber={++empIndex} />
					</Page>
				);
			})}
		</Document>
	);
};

// Footer component to display page numbers
const Footer = ({ pageNumber }) => (
	<Text style={styles.footer}>Page: {pageNumber}</Text>
);

export default PayrollReport;
