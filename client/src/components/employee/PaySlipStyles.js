import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
	page: {
		padding: 50,
		margin: "0 auto",
	},
	title: {
		fontSize: 14,
		fontWeight: "700",
		marginBottom: 5,
		textAlign: "center",
	},
	header: {
		width: "100%",
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "row",
		marginBottom: 10,
		paddingVertical: 10,
		paddingHorizontal: 20,
		fontSize: 16,
		fontWeight: "bold",
	},
	titleContainer: {
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		alignItems: "center",
		marginBottom: 20,
		marginTop: 20,
	},
	flex: {
		width: "100%",
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
	},
	image: {
		width: 100,
		height: 100,
		marginLeft: 10,
		objectFit: "contain",
	},
	section: {
		marginBottom: 20,
	},
	sectionTitle: {
		fontSize: 12,
		fontWeight: "700",
		marginBottom: 10,
	},
	text: {
		fontSize: 10,
		marginBottom: 2,
	},
	// Table styles
	table: {
		display: "table",
		width: "90%",
		borderStyle: "solid",
		borderWidth: 1,
		borderRightWidth: 0,
		borderBottomWidth: 0,
		margin: "0 auto",
	},
	tableRow: {
		margin: "auto",
		flexDirection: "row",
	},
	tableCol: {
		width: "25%",
		borderStyle: "solid",
		borderWidth: 1,
		borderLeftWidth: 0,
		borderTopWidth: 0,
	},
	employeeCol: {
		width: "50%",
	},
	mainCol: {
		width: "45%",
		borderStyle: "solid",
		borderWidth: 1,
		borderLeftWidth: 0,
		borderTopWidth: 0,
	},
	numberCol: {
		width: "10%",
		borderStyle: "solid",
		borderWidth: 1,
		borderLeftWidth: 0,
		borderTopWidth: 0,
	},
	tableCell: {
		margin: "auto",
		marginTop: 5,
		fontSize: 8,
		paddingLeft: 5,
		paddingRight: 5,
		paddingTop: 2,
		paddingBottom: 2,
		textAlign: "left",
	},
	tableHeader: {
		backgroundColor: "#000",
		color: "#fff",
		fontWeight: "800",
	},
	summary: {
		marginTop: 20,
		textAlign: "right",
	},
	summaryCol: {
		width: "20%",
		borderStyle: "solid",
		borderWidth: 1,
		borderLeftWidth: 0,
		borderTopWidth: 0,
	},
	summaryValue: {
		fontSize: 12,
		fontWeight: "normal",
		marginLeft: 10,
	},
});
