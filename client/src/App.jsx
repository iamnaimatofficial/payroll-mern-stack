import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Auth Layout and Pages
import AuthLayout from "./_auth/AuthLayout";
import SignUpForm from "./_auth/forms/SignUpForm";
import SignInForm from "./_auth/forms/SignInForm";

// Root Layout and Pages
import RootLayout from "./_root/RootLayout";
import Dashboard from "./_root/pages/Dashboard";
import Employees from "./_root/pages/Employees";
import Sections from "./_root/pages/Sections";
import Scales from "./_root/pages/Scales";
import Wages from "./_root/pages/Wages";
import Payroll from "./_root/pages/Payroll";
import Allowances from "./_root/pages/Allowances";
import Deductions from "./_root/pages/Deductions";
import Designations from "./_root/pages/Designations";
import CreateEmployee from "./_root/pages/CreateEmployee";

function App() {
	return (
		<>
			<Toaster />
			<main className="">
				<Routes>
					{/* Public Routes */}
					<Route element={<AuthLayout />}>
						<Route path="/auth/sign-up" element={<SignUpForm />} />
						<Route path="/auth/sign-in" element={<SignInForm />} />
					</Route>

					{/* Private Routes */}
					<Route element={<RootLayout />}>
						<Route index element={<Dashboard />} />
						<Route path="/employees" element={<Employees />} />
						<Route path="/create-employee" element={<CreateEmployee />} />
						<Route path="/designations" element={<Designations />} />
						<Route path="/sections" element={<Sections />} />
						<Route path="/scales" element={<Scales />} />
						<Route path="/allowances" element={<Allowances />} />
						<Route path="/deductions" element={<Deductions />} />
						<Route path="/wages" element={<Wages />} />
						<Route path="/payroll" element={<Payroll />} />
					</Route>
				</Routes>
			</main>
		</>
	);
}

export default App;
