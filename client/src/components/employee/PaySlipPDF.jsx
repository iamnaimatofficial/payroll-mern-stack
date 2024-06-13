/* eslint-disable react/prop-types */
import { Document, Page, View, Text, Image } from "@react-pdf/renderer";

import logo from "../../assets/bise-logo.png";
import { styles } from "./PaySlipStyles";

const PaySlipPDF = (props) => {
	const {
		employee,
		employeeAllowances,
		employeeDeductions,
		years,
		months,
		days,
		summary,
	} = props;

	const currentDate = new Date();

	let allowanceCount = 1;
	let deductionCount = 1;

	return (
		<Document>
			<Page size="A4" style={styles.page}>
				{/* Title section */}
				<View style={styles.header}>
					<View style={styles.titleContainer}>
						<Text style={styles.title}>
							BOARD OF INTERMEDIATE & SECONDARY EDUCTION
						</Text>
						<Text style={styles.title}>DISTRICT DERA ISMAIL KHAN</Text>
						<Text style={styles.title}>
							Monthly Salary Statement (
							{currentDate.toLocaleString("default", { month: "long" })}-{" "}
							{currentDate.getUTCFullYear()})
						</Text>
					</View>
					<Image style={styles.image} src={logo} />
				</View>
				{/* Basic Information section */}
				{employee && (
					<View style={styles.section}>
						<Text style={styles.sectionTitle}>
							Personal Information of Mr {employee.name.toUpperCase()} s/d/w of
							{employee.fatherName.toUpperCase()}
						</Text>
						<View style={[styles.tableRow, { marginBottom: "25px" }]}>
							<View style={styles.employeeCol}>
								<Text style={styles.text}>Gender: {employee.gender}</Text>
								<Text style={styles.text}>
									Date of Birth: {employee.dob?.toString().split("T")[0]}
								</Text>
								<Text style={styles.text}>NTN: {employee.NTN}</Text>
							</View>
							<View style={styles.employeeCol}>
								<Text style={styles.text}>CNIC: {employee.cnic} </Text>
								<Text style={styles.text}>
									Entry Date: {employee.entryDate?.toString().split("T")[0]}
								</Text>

								<Text style={styles.text}>
									Length of Service:{" "}
									{years ? (
										<Text>
											{years} Years, {months} Months {days} Days
										</Text>
									) : months ? (
										<Text>
											{months} Months {days} Days
										</Text>
									) : (
										<Text>{days} Days</Text>
									)}
								</Text>
							</View>
						</View>
						<View style={styles.tableRow}>
							<View style={styles.employeeCol}>
								<Text style={styles.text}>
									Employee Type: {employee.employeeType}
								</Text>
								<Text style={styles.text}>
									Designation: {employee?.designation?.name}
								</Text>
								<Text style={styles.text}>
									Section: {employee?.section?.name}
								</Text>
								<Text style={styles.text}>Scale: {employee?.scale.name}</Text>
							</View>
							<View style={styles.employeeCol}>
								<Text style={styles.text}>
									Posting City: {employee.postingCity}
								</Text>
								<Text style={styles.text}>Email: {employee.email}</Text>
								<Text style={styles.text}>
									Phone Number: {employee.phoneNumber}{" "}
								</Text>
								<Text style={styles.text}>WhatsApp: {employee.whatsApp} </Text>
							</View>
						</View>
					</View>
				)}
				{/* Allowances table */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Pay and Allowances</Text>
					<View style={styles.table}>
						<View style={[styles.tableRow, styles.tableHeader]}>
							<View style={[styles.numberCol]}>
								<Text style={styles.tableCell}>S.No</Text>
							</View>
							<View style={[styles.mainCol]}>
								<Text style={styles.tableCell}>Wage Type</Text>
							</View>
							<View style={[styles.mainCol]}>
								<Text style={styles.tableCell}>Amount (Rs.)</Text>
							</View>
						</View>
						<View style={styles.tableRow}>
							<View style={[styles.numberCol]}>
								<Text style={styles.tableCell}>{allowanceCount++}</Text>
							</View>
							<View style={[styles.mainCol]}>
								<Text style={styles.tableCell}>Basic Pay</Text>
							</View>
							<View style={[styles.mainCol]}>
								<Text style={styles.tableCell}>
									{employee.basicPay.toLocaleString()}
								</Text>
							</View>
						</View>
						{employeeAllowances?.allowances &&
							employeeAllowances?.allowances.length > 0 &&
							employeeAllowances?.allowances?.map((employeeAllowance) => (
								<View style={styles.tableRow} key={employeeAllowance._id}>
									<View style={[styles.numberCol]}>
										<Text style={styles.tableCell}>{allowanceCount++}</Text>
									</View>
									<View style={[styles.mainCol]}>
										<Text
											style={[
												styles.tableCell,
												{ textAlign: "left !important" },
											]}
										>
											{employeeAllowance.allowance.name}
										</Text>
									</View>
									<View style={[styles.mainCol]}>
										<Text style={styles.tableCell}>
											{employeeAllowance.amount.toLocaleString()}
										</Text>
									</View>
								</View>
							))}
					</View>
				</View>
				{/*  Deductions table */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Deductions</Text>
					<View style={styles.table}>
						<View style={[styles.tableRow, styles.tableHeader]}>
							<View style={[styles.numberCol]}>
								<Text style={styles.tableCell}>S.No</Text>
							</View>
							<View style={[styles.mainCol]}>
								<Text style={styles.tableCell}>Wage Type</Text>
							</View>
							<View style={[styles.mainCol]}>
								<Text style={styles.tableCell}>Amount (Rs.)</Text>
							</View>
						</View>
						{employeeDeductions?.deductions &&
							employeeDeductions?.deductions.length > 0 &&
							employeeDeductions?.deductions.map((employeeDeduction) => (
								<View style={styles.tableRow} key={employeeDeduction._id}>
									<View style={[styles.numberCol]}>
										<Text style={styles.tableCell}>{deductionCount++}</Text>
									</View>
									<View style={[styles.mainCol]}>
										<Text
											style={[
												styles.tableCell,
												{ textAlign: "left !important" },
											]}
										>
											{employeeDeduction?.deduction?.name}
										</Text>
									</View>
									<View style={[styles.mainCol]}>
										<Text style={styles.tableCell}>
											{employeeDeduction.amount.toLocaleString()}
										</Text>
									</View>
								</View>
							))}
					</View>
				</View>
				{/* Summary section */}
				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Summary</Text>
					<View style={[styles.table, styles.summaryTable]}>
						<View style={[styles.tableRow, styles.tableHeader]}>
							<View style={[styles.summaryCol]}>
								<Text style={styles.tableCell}>Basic Pay</Text>
							</View>
							<View style={[styles.summaryCol]}>
								<Text style={styles.tableCell}>Total Allowances</Text>
							</View>
							<View style={[styles.summaryCol]}>
								<Text style={styles.tableCell}>Gross Pay</Text>
							</View>
							<View style={[styles.summaryCol]}>
								<Text style={styles.tableCell}>Total Deductions</Text>
							</View>
							<View style={[styles.summaryCol]}>
								<Text style={styles.tableCell}>Net Pay</Text>
							</View>
						</View>
						{summary && (
							<View style={styles.tableRow}>
								<View style={[styles.summaryCol]}>
									<Text style={styles.tableCell}>{summary.basicPay}</Text>
								</View>
								<View style={[styles.summaryCol]}>
									<Text style={styles.tableCell}>
										{summary.totalAllowances}
									</Text>
								</View>
								<View style={[styles.summaryCol]}>
									<Text style={styles.tableCell}>{summary.grossPay}</Text>
								</View>
								<View style={[styles.summaryCol]}>
									<Text style={styles.tableCell}>
										{" "}
										-{summary.totalDeductions}
									</Text>
								</View>
								<View style={[styles.summaryCol]}>
									<Text style={styles.tableCell}>{summary.netPay}</Text>
								</View>
							</View>
						)}
					</View>
				</View>
			</Page>
		</Document>
	);
};

export default PaySlipPDF;
